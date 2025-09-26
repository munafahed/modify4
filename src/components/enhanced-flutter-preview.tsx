"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  ArrowLeft,
  ArrowRight,
  Home,
  User,
  Settings,
  Search,
  Bell,
  MessageCircle,
  Info,
  LogIn,
  UserPlus,
  BarChart3,
  Palette,
  Sun,
  Moon,
  Zap,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Star,
  Heart,
  Shield,
  Rocket,
  Play,
  Pause,
  Volume2,
  Wifi,
  Battery,
  Signal,
  Navigation,
  Menu,
  X,
  Download,
  Share,
  Edit3,
  Camera,
  Image,
  Calendar,
  Clock,
  Globe,
  Lock,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { AppConfig } from "@/components/flutter-preview-frame";

export interface EnhancedPreviewProps {
  appConfig: AppConfig;
  className?: string;
  showInteractionHints?: boolean;
  enableHapticFeedback?: boolean;
}

// Enhanced interactive components with haptic feedback simulation
export function EnhancedFlutterPreview({ 
  appConfig, 
  className,
  showInteractionHints = true,
  enableHapticFeedback = true
}: EnhancedPreviewProps) {
  const [currentScreen, setCurrentScreen] = useState('Splash Screen');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>(appConfig.theme === 'dark' ? 'dark' : 'light');
  const [batteryLevel, setBatteryLevel] = useState(87);
  const [time, setTime] = useState(new Date());
  const [showNotification, setShowNotification] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(75);
  const [interactionCount, setInteractionCount] = useState(0);
  const [lastInteraction, setLastInteraction] = useState<string>('');

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Auto-transition from splash to onboarding
  useEffect(() => {
    if (currentScreen === 'Splash Screen') {
      const timer = setTimeout(() => {
        handleNavigate('Onboarding');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Simulate haptic feedback
  const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
    if (enableHapticFeedback && 'vibrate' in navigator) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [30, 10, 30]
      };
      navigator.vibrate(patterns[type]);
    }
  };

  const handleNavigate = (screenName: string) => {
    triggerHaptic('light');
    setCurrentScreen(screenName);
    setInteractionCount(prev => prev + 1);
    setLastInteraction(`Navigated to ${screenName}`);
  };

  const handleButtonPress = (action: string) => {
    triggerHaptic('medium');
    setLastInteraction(action);
    setInteractionCount(prev => prev + 1);
    
    // Show contextual notifications
    if (action.includes('button') || action.includes('action')) {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2000);
    }
  };

  const toggleTheme = () => {
    triggerHaptic('light');
    setPreviewTheme(prev => prev === 'light' ? 'dark' : 'light');
    setLastInteraction('Theme toggled');
  };

  // Enhanced Status Bar Component
  const StatusBar = () => (
    <div className={cn(
      "w-full h-6 px-4 flex items-center justify-between text-xs font-medium",
      previewTheme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <div className="flex items-center space-x-1">
        <span>{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Signal className="h-3 w-3" />
        <Wifi className="h-3 w-3" />
        <Battery className={cn("h-3 w-3", batteryLevel > 20 ? 'text-green-500' : 'text-red-500')} />
        <span className="text-xs">{batteryLevel}%</span>
      </div>
    </div>
  );

  // Enhanced Navigation Component with haptic feedback
  const BottomNavigation = ({ onNavigate }: { onNavigate: (screen: string) => void }) => (
    <motion.div 
      className={cn(
        "w-full border-t p-2",
        previewTheme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
      )}
      initial={{ y: 50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-around">
        {[
          { icon: Home, label: 'Home', screen: 'Home' },
          { icon: Search, label: 'Search', screen: 'Search' },
          { icon: MessageCircle, label: 'Chat', screen: 'Chat' },
          { icon: User, label: 'Profile', screen: 'Profile' }
        ].map((item, index) => (
          <motion.button
            key={index}
            className={cn(
              "flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200",
              currentScreen === item.screen 
                ? 'text-white' 
                : previewTheme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            )}
            style={{ 
              backgroundColor: currentScreen === item.screen ? appConfig.colors.primary : 'transparent' 
            }}
            onClick={() => {
              onNavigate(item.screen);
              handleButtonPress(`${item.label} tab pressed`);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );

  // Enhanced Splash Screen with advanced animations
  const EnhancedSplashScreen = () => (
    <div 
      className="flex flex-col items-center justify-center h-full relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${appConfig.colors.primary}, ${appConfig.colors.secondary})` 
      }}
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent rounded-full transform scale-150" />
      </motion.div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/30 rounded-full"
          initial={{ 
            x: Math.random() * 300, 
            y: Math.random() * 600,
            scale: 0 
          }}
          animate={{ 
            y: [0, -50, 0],
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
      
      <motion.div
        initial={{ scale: 0, rotateY: -180 }}
        animate={{ scale: 1, rotateY: 0 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="text-6xl mb-4 relative z-10"
      >
        📱
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-white text-3xl font-bold mb-2 text-center px-4 relative z-10"
      >
        {appConfig.appName}
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-white/90 text-center px-6 relative z-10 mb-8"
      >
        {appConfig.description}
      </motion.p>
      
      {/* Loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10"
      >
        <div className="flex space-x-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-white/60 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 text-sm"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Tap to continue
        </motion.div>
      </motion.div>
    </div>
  );

  // Enhanced Home Screen with interactive elements
  const EnhancedHomeScreen = () => (
    <div className={cn("h-full flex flex-col", previewTheme === 'dark' ? 'bg-gray-900' : 'bg-white')}>
      {/* Enhanced Header */}
      <div 
        className="px-6 py-6 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${appConfig.colors.primary}, ${appConfig.colors.secondary})` }}
      >
        <motion.div
          className="absolute inset-0 bg-white/10"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="flex items-center justify-between relative z-10">
          <div>
            <motion.h1 
              className="text-2xl font-bold"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {appConfig.appName}
            </motion.h1>
            <motion.p
              className="text-white/90 mt-1"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Welcome back! 👋
            </motion.p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {previewTheme === 'dark' ? 
                <Sun className="h-5 w-5" /> : 
                <Moon className="h-5 w-5" />
              }
            </motion.button>
            
            <motion.button
              className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors relative"
              onClick={() => handleButtonPress('Notification button pressed')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="h-5 w-5" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.button>
          </div>
        </div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-2 gap-4 mt-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="bg-white/20 rounded-xl p-4 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleButtonPress('Stats card pressed')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Interactions</p>
                <p className="text-white text-xl font-bold">{interactionCount}</p>
              </div>
              <Zap className="h-6 w-6 text-white/80" />
            </div>
          </motion.div>
          
          <motion.div
            className="bg-white/20 rounded-xl p-4 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleButtonPress('Activity card pressed')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Activity</p>
                <p className="text-white text-xl font-bold">92%</p>
              </div>
              <BarChart3 className="h-6 w-6 text-white/80" />
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Content Area */}
      <div className="flex-1 p-6 overflow-y-auto">
        <motion.h2
          className={cn("text-lg font-semibold mb-4", previewTheme === 'dark' ? 'text-white' : 'text-gray-800')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Quick Actions
        </motion.h2>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            { icon: Camera, label: 'Camera', color: appConfig.colors.primary },
            { icon: Image, label: 'Gallery', color: appConfig.colors.secondary },
            { icon: Calendar, label: 'Calendar', color: appConfig.colors.accent },
            { icon: Settings, label: 'Settings', color: appConfig.colors.primary }
          ].map((action, index) => (
            <motion.button
              key={index}
              className={cn(
                "p-4 rounded-xl border-2 border-dashed transition-all duration-200",
                previewTheme === 'dark' 
                  ? 'border-gray-600 hover:border-gray-500 bg-gray-800/50' 
                  : 'border-gray-300 hover:border-gray-400 bg-gray-50'
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.02, borderStyle: 'solid' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleButtonPress(`${action.label} action pressed`)}
              style={{ borderColor: action.color + '40' }}
            >
              <action.icon 
                className="h-8 w-8 mx-auto mb-2" 
                style={{ color: action.color }}
              />
              <p className={cn("text-sm font-medium", previewTheme === 'dark' ? 'text-gray-200' : 'text-gray-700')}>
                {action.label}
              </p>
            </motion.button>
          ))}
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className={cn("text-md font-medium mb-3", previewTheme === 'dark' ? 'text-white' : 'text-gray-800')}>
            Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { icon: MessageCircle, text: lastInteraction || 'Welcome to your app!', time: 'Just now' },
              { icon: User, text: 'Profile updated', time: '2 min ago' },
              { icon: Settings, text: 'Settings synced', time: '5 min ago' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-lg",
                  previewTheme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                )}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.01 }}
              >
                <div 
                  className="p-2 rounded-full"
                  style={{ backgroundColor: appConfig.colors.primary + '20' }}
                >
                  <item.icon 
                    className="h-4 w-4" 
                    style={{ color: appConfig.colors.primary }}
                  />
                </div>
                <div className="flex-1">
                  <p className={cn("text-sm", previewTheme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                    {item.text}
                  </p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  // Screen renderer with enhanced animations
  const renderScreen = () => {
    const screenComponents = {
      'Splash Screen': <EnhancedSplashScreen />,
      'Home': <EnhancedHomeScreen />,
      // Add other enhanced screens here
    };

    return screenComponents[currentScreen as keyof typeof screenComponents] || <EnhancedHomeScreen />;
  };

  return (
    <div className={cn("relative", className)}>
      {/* Device Frame */}
      <div className="relative mx-auto">
        {/* Phone Frame */}
        <div className="w-full max-w-sm mx-auto bg-black rounded-3xl p-2 shadow-2xl">
          {/* Screen */}
          <div className="bg-white rounded-2xl overflow-hidden h-[600px] flex flex-col relative">
            <StatusBar />
            
            <div className="flex-1 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  {renderScreen()}
                </motion.div>
              </AnimatePresence>
            </div>

            <BottomNavigation onNavigate={handleNavigate} />
          </div>
        </div>

        {/* Interaction Hints */}
        <AnimatePresence>
          {showInteractionHints && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute -bottom-16 left-1/2 transform -translate-x-1/2"
            >
              <Card className="p-3 shadow-lg bg-background/95 backdrop-blur-sm">
                <p className="text-sm text-center text-muted-foreground">
                  💡 Try tapping buttons, switching themes, or navigating between screens
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification Toast */}
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              className="absolute top-8 left-1/2 transform -translate-x-1/2 z-50"
            >
              <Card className="p-3 shadow-lg bg-background border-2" style={{ borderColor: appConfig.colors.primary }}>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Action completed!</span>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}