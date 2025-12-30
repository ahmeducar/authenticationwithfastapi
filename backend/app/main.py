from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.database import get_db, engine, Base
from app import models, schemas, auth
import logging
 
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(title="Authentication Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    from app.database import engine, DATABASE_URL
    
    try:
        db_info = DATABASE_URL.split('@')[1] if '@' in DATABASE_URL else '***'
        logger.info(f" Connecting to database: {db_info}")
        
        with engine.connect() as conn:
            logger.info("Database connection successful")
        
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables created successfully")
        logger.info("Application started successfully!")
        
    except Exception as e:
        error_msg = str(e)
        logger.warning("=" * 60)
        logger.warning("DATABASE CONNECTION FAILED!")
        logger.warning("=" * 60)
        logger.warning(f"Error: {error_msg}")
        logger.warning("\n Application will start but database operations will fail.")
        logger.warning("\n Please check:")
        logger.warning("1. PostgreSQL service is running")
        logger.warning("2. Database 'authdb' exists (run: python create_db.py)")
        logger.warning("3. Database credentials in database.py are correct")
        logger.warning("4. Port 5432 is not blocked by firewall")
        logger.warning("\nTo test connection, run: python test_db_connection.py")
        logger.warning("=" * 60)


security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials
    payload = auth.verify_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"}, 
        )
    user_id = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
        )
    user = db.query(models.User).filter(models.User.id == int(user_id)).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
    return user


@app.post("/auth/signin", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def signin(user_data: schemas.UserSignInRequest, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    hashed_password = auth.get_password_hash(user_data.password)
    new_user = models.User(
        name=user_data.name,
        surname=user_data.surname,
        email=user_data.email,
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user


@app.post("/auth/login", response_model=schemas.TokenResponse)
def login(credentials: schemas.UserLoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == credentials.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        ) 
    
    if not auth.verify_password(credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    access_token = auth.create_access_token(data={"sub": str(user.id)})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/auth/me", response_model=schemas.UserResponse)
def get_current_user_info(current_user: models.User = Depends(get_current_user)):
    return current_user


@app.get("/health")
def health_check():
    return {"status": "ok"}

