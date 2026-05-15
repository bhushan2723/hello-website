import React, { useState, useEffect } from 'react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStatus, setDeployStatus] = useState('idle');
  const [showFeatures, setShowFeatures] = useState(false);

  useEffect(() => {
    if (isDeploying) {
      const steps = ['building', 'testing', 'deploying'];
      let currentStep = 0;
      
      const interval = setInterval(() => {
        if (currentStep < steps.length) {
          setDeployStatus(steps[currentStep]);
          currentStep++;
        } else {
          setDeployStatus('success');
          setIsDeploying(false);
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isDeploying]);

  const handleDeploy = () => {
    setIsDeploying(true);
    setDeployStatus('building');
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: darkMode 
        ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      transition: 'all 0.5s ease',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    card: {
      backgroundColor: darkMode ? '#2d2d44' : 'white',
      padding: '50px 40px',
      borderRadius: '20px',
      boxShadow: darkMode 
        ? '0 20px 60px rgba(0,0,0,0.5)' 
        : '0 20px 60px rgba(0,0,0,0.3)',
      textAlign: 'center',
      maxWidth: '500px',
      width: '90%',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(10px)',
      border: darkMode ? '1px solid #4a4a6a' : '1px solid transparent',
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: darkMode 
        ? 'radial-gradient(circle at 50% 0%, #4a4a6a, transparent 70%)'
        : 'radial-gradient(circle at 50% 0%, #667eea, transparent 70%)',
      opacity: 0.1,
      pointerEvents: 'none',
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '800',
      marginBottom: '10px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      letterSpacing: '-1px',
    },
    badge: {
      display: 'inline-block',
      padding: '5px 15px',
      backgroundColor: darkMode ? '#4ade80' : '#4ade80',
      color: darkMode ? '#1a1a2e' : '#1a1a2e',
      borderRadius: '20px',
      fontSize: '0.9rem',
      fontWeight: '600',
      marginBottom: '25px',
      letterSpacing: '0.5px',
      animation: 'pulse 2s infinite',
    },
    description: {
      color: darkMode ? '#b0b0cc' : '#666',
      fontSize: '1.1rem',
      lineHeight: '1.6',
      marginBottom: '30px',
    },
    featuresContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      marginBottom: '30px',
      opacity: showFeatures ? 1 : 0,
      maxHeight: showFeatures ? '200px' : '0',
      overflow: 'hidden',
      transition: 'all 0.5s ease',
    },
    featureItem: {
      padding: '15px 10px',
      backgroundColor: darkMode ? '#3d3d5c' : '#f8f9fa',
      borderRadius: '12px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    featureIcon: {
      fontSize: '2rem',
      marginBottom: '8px',
    },
    featureText: {
      color: darkMode ? '#e0e0ff' : '#333',
      fontSize: '0.85rem',
      fontWeight: '600',
    },
    statusContainer: {
      marginBottom: '25px',
      padding: '15px',
      backgroundColor: darkMode ? '#3d3d5c' : '#f0f4ff',
      borderRadius: '12px',
      display: deployStatus !== 'idle' ? 'block' : 'none',
    },
    statusBar: {
      height: '4px',
      backgroundColor: darkMode ? '#4a4a6a' : '#e0e0e0',
      borderRadius: '2px',
      marginTop: '10px',
      overflow: 'hidden',
    },
    statusProgress: {
      height: '100%',
      backgroundColor: '#4ade80',
      borderRadius: '2px',
      transition: 'width 0.5s ease',
      width: 
        deployStatus === 'building' ? '33%' :
        deployStatus === 'testing' ? '66%' :
        deployStatus === 'deploying' ? '90%' :
        deployStatus === 'success' ? '100%' : '0%',
    },
    statusText: {
      color: darkMode ? '#b0b0cc' : '#666',
      fontSize: '0.9rem',
      textTransform: 'capitalize',
    },
    button: {
      padding: '14px 30px',
      backgroundColor: isDeploying 
        ? '#6b7280' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      cursor: isDeploying ? 'not-allowed' : 'pointer',
      fontSize: '1.1rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      background: isDeploying ? '#6b7280' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: isDeploying ? 'none' : '0 10px 30px rgba(102, 126, 234, 0.4)',
      transform: 'translateY(0)',
      marginBottom: '15px',
      width: '100%',
    },
    secondaryButton: {
      padding: '12px 25px',
      backgroundColor: 'transparent',
      color: darkMode ? '#b0b0cc' : '#666',
      border: `1px solid ${darkMode ? '#4a4a6a' : '#e0e0e0'}`,
      borderRadius: '12px',
      cursor: 'pointer',
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      width: '100%',
    },
    footer: {
      marginTop: '25px',
      color: darkMode ? '#6b6b8a' : '#999',
      fontSize: '0.85rem',
    },
    toggleContainer: {
      position: 'absolute',
      top: '20px',
      right: '20px',
    },
    toggleButton: {
      backgroundColor: darkMode ? '#4a4a6a' : '#f0f0f0',
      border: 'none',
      borderRadius: '25px',
      padding: '8px 15px',
      cursor: 'pointer',
      fontSize: '1.2rem',
      transition: 'all 0.3s ease',
    },
    stats: {
      display: 'flex',
      justifyContent: 'space-around',
      marginBottom: '25px',
      padding: '15px',
      backgroundColor: darkMode ? '#3d3d5c' : '#f8f9fa',
      borderRadius: '12px',
    },
    statItem: {
      textAlign: 'center',
    },
    statNumber: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#667eea',
      display: 'block',
    },
    statLabel: {
      fontSize: '0.8rem',
      color: darkMode ? '#b0b0cc' : '#666',
      marginTop: '5px',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.cardGlow}></div>
        
        <div style={styles.toggleContainer}>
          <button 
            style={styles.toggleButton}
            onClick={() => setDarkMode(!darkMode)}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <div style={styles.badge}>
          🚀 Production Ready
        </div>

        <h1 style={styles.title}>
          CI/CD Pipeline
        </h1>

        <p style={styles.description}>
          Experience seamless deployment with our automated CI/CD pipeline. 
          Push to GitHub and watch your changes go live in seconds.
        </p>

        <div style={styles.stats}>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>99.9%</span>
            <span style={styles.statLabel}>Uptime</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>&lt;2min</span>
            <span style={styles.statLabel}>Deploy Time</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>100+</span>
            <span style={styles.statLabel}>Deployments</span>
          </div>
        </div>

        <div style={styles.featuresContainer}>
          <div style={styles.featureItem}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}>
            <div style={styles.featureIcon}>🔧</div>
            <div style={styles.featureText}>Automated Builds</div>
          </div>
          <div style={styles.featureItem}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}>
            <div style={styles.featureIcon}>✅</div>
            <div style={styles.featureText}>Auto Testing</div>
          </div>
          <div style={styles.featureItem}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}>
            <div style={styles.featureIcon}>🌍</div>
            <div style={styles.featureText}>Live Deploy</div>
          </div>
        </div>

        <div style={styles.statusContainer}>
          <div style={styles.statusText}>
            {deployStatus === 'idle' && 'Ready to deploy'}
            {deployStatus === 'building' && '🏗️ Building application...'}
            {deployStatus === 'testing' && '🧪 Running tests...'}
            {deployStatus === 'deploying' && '🚀 Deploying to production...'}
            {deployStatus === 'success' && '✨ Deployment successful!'}
          </div>
          <div style={styles.statusBar}>
            <div style={styles.statusProgress}></div>
          </div>
        </div>

        <button 
          style={styles.button}
          onClick={handleDeploy}
          disabled={isDeploying}
          onMouseEnter={(e) => {
            if (!isDeploying) {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.6)';
            }
          }}
          onMouseLeave={(e) => {
            if (!isDeploying) {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
            }
          }}
        >
          {isDeploying ? '⏳ Deploying...' : '🚀 Trigger Deployment'}
        </button>

        <button 
          style={styles.secondaryButton}
          onClick={() => setShowFeatures(!showFeatures)}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = darkMode ? '#4a4a6a' : '#f0f0f0';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
          }}
        >
          {showFeatures ? '🔽 Hide Features' : '🔼 Show Features'}
        </button>

        <div style={styles.footer}>
          Powered by GitHub Actions • Automated CI/CD Pipeline
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}

export default App;