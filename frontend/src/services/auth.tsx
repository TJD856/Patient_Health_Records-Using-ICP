import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Actor, HttpAgent } from '@dfinity/agent';
import { Principal } from '@dfinity/principal';

// Types
interface BlockchainIdentity {
  address: string;
  public_key: string;
  private_key_hash: string;
  verification_hash: string;
  created_at: bigint;
  verified: boolean;
}

interface User {
  id: Principal;
  name: string;
  blockchain_identity: BlockchainIdentity;
}

interface AuthResponse {
  success: boolean;
  user_id: Principal;
  name: string;
  blockchain_identity: BlockchainIdentity;
  message: string;
}

// Create actor (simplified for demo)
const createActor = () => {
  // In production, this would connect to your deployed canister
  // For now, we'll simulate the canister responses
  return {
    authenticate_user: async (email: string, password: string): Promise<{ Ok?: AuthResponse; Err?: string }> => {
      // Simulate validation
      if (email === 'demo@healthhub.com' && password === 'Demo123!') {
        return {
          Ok: {
            success: true,
            user_id: Principal.fromText('rdmx6-jaaaa-aaaah-qcaiq-cai'),
            name: 'Dr. Sarah Johnson',
            blockchain_identity: {
              address: '0x742d35cc3bb3c9f4c3b3cc9f4c3b3cc',
              public_key: '0x04a7c2c85b1b3cc9f4c3b3cc9f4c3b3cc9f4c3b3cc',
              private_key_hash: 'a1b2c3d4e5f6',
              verification_hash: 'abc123def456789',
              created_at: BigInt(Date.now() * 1000000),
              verified: true
            },
            message: 'Authentication successful. Blockchain identity verified.'
          }
        };
      } else {
        return { Err: 'Invalid credentials' };
      }
    },
    register_user: async (email: string, password: string, name: string): Promise<{ Ok?: AuthResponse; Err?: string }> => {
      // Simulate registration
      return {
        Ok: {
          success: true,
          user_id: Principal.fromText('rdmx6-jaaaa-aaaah-qcaiq-cai'),
          name,
          blockchain_identity: {
            address: '0x' + Math.random().toString(16).substring(2, 42),
            public_key: '0x04' + Math.random().toString(16).substring(2, 66),
            private_key_hash: Math.random().toString(16).substring(2, 18),
            verification_hash: Math.random().toString(16).substring(2, 66),
            created_at: BigInt(Date.now() * 1000000),
            verified: true
          },
          message: 'User registered successfully with blockchain identity'
        }
      };
    }
  };
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('health_records_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const actor = createActor();
    const result = await actor.authenticate_user(email, password);

    if (result.Ok) {
      const userData: User = {
        id: result.Ok.user_id,
        name: result.Ok.name,
        blockchain_identity: result.Ok.blockchain_identity
      };

      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('health_records_user', JSON.stringify(userData));
    } else {
      throw new Error(result.Err || 'Authentication failed');
    }
  };

  const register = async (email: string, password: string, name: string): Promise<void> => {
    const actor = createActor();
    const result = await actor.register_user(email, password, name);

    if (result.Ok) {
      const userData: User = {
        id: result.Ok.user_id,
        name: result.Ok.name,
        blockchain_identity: result.Ok.blockchain_identity
      };

      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('health_records_user', JSON.stringify(userData));
    } else {
      throw new Error(result.Err || 'Registration failed');
    }
  };

  const logout = (): void => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('health_records_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
