"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Type,
  Layout,
  Settings,
  Eye,
  EyeOff,
  RotateCcw,
  Smartphone,
  Monitor,
  Tablet,
  Sun,
  Moon,
  Paintbrush,
  RefreshCw,
  Save,
  Zap,
  Download,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FlutterPreviewFrame, type AppConfig } from "@/components/flutter-preview-frame";
import { cn } from "@/lib/utils";

interface LivePreviewConfigProps {
  initialConfig: AppConfig;
  onConfigChange: (config: AppConfig) => void;
  onApprove: () => void;
  onBack: () => void;
}

type DeviceType = 'mobile' | 'tablet' | 'desktop';
type PreviewMode = 'light' | 'dark' | 'auto';

export function LivePreviewConfig({ 
  initialConfig, 
  onConfigChange, 
  onApprove, 
  onBack 
}: LivePreviewConfigProps) {
  const [config, setConfig] = useState<AppConfig>(initialConfig);
  const [deviceType, setDeviceType] = useState<DeviceType>('mobile');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('light');
  const [showConfigPanel, setShowConfigPanel] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isAutoSave, setIsAutoSave] = useState(true);

  // Auto-save changes with debounce
  useEffect(() => {
    if (isAutoSave) {
      const timer = setTimeout(() => {
        onConfigChange(config);
        setHasUnsavedChanges(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [config, isAutoSave, onConfigChange]);

  const updateConfig = (updates: Partial<AppConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
    setHasUnsavedChanges(true);
  };

  const updateColors = (colorType: keyof AppConfig['colors'], value: string) => {
    setConfig(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [colorType]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  const resetToDefaults = () => {
    setConfig(initialConfig);
    setHasUnsavedChanges(false);
  };

  const manualSave = () => {
    onConfigChange(config);
    setHasUnsavedChanges(false);
  };

  const getDeviceClass = () => {
    switch (deviceType) {
      case 'mobile':
        return 'w-full max-w-sm mx-auto';
      case 'tablet':
        return 'w-full max-w-md mx-auto';
      case 'desktop':
        return 'w-full max-w-2xl mx-auto';
      default:
        return 'w-full max-w-sm mx-auto';
    }
  };

  const ConfigPanel = () => (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      className="w-80 bg-background border-r border-border h-full overflow-y-auto"
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Live Config Panel</h3>
          <div className="flex items-center space-x-2">
            <Badge variant={hasUnsavedChanges ? "destructive" : "secondary"}>
              {hasUnsavedChanges ? "Unsaved" : "Saved"}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowConfigPanel(false)}
            >
              <EyeOff className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <Switch
            checked={isAutoSave}
            onCheckedChange={setIsAutoSave}
          />
          <Label className="text-sm">Auto-save changes</Label>
        </div>

        {!isAutoSave && hasUnsavedChanges && (
          <Button
            onClick={manualSave}
            size="sm"
            className="w-full mb-4"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        )}
      </div>

      <Tabs defaultValue="app" className="w-full">
        <TabsList className="grid w-full grid-cols-3 p-1 m-4">
          <TabsTrigger value="app" className="text-xs">
            <Type className="h-3 w-3 mr-1" />
            App
          </TabsTrigger>
          <TabsTrigger value="design" className="text-xs">
            <Palette className="h-3 w-3 mr-1" />
            Design
          </TabsTrigger>
          <TabsTrigger value="layout" className="text-xs">
            <Layout className="h-3 w-3 mr-1" />
            Layout
          </TabsTrigger>
        </TabsList>

        <TabsContent value="app" className="p-4 space-y-4">
          <div>
            <Label htmlFor="app-name" className="text-sm font-medium">App Name</Label>
            <Input
              id="app-name"
              value={config.appName}
              onChange={(e) => updateConfig({ appName: e.target.value })}
              placeholder="Enter app name"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="app-description" className="text-sm font-medium">Description</Label>
            <Input
              id="app-description"
              value={config.description}
              onChange={(e) => updateConfig({ description: e.target.value })}
              placeholder="App description"
              className="mt-1"
            />
          </div>

          <Separator />

          <div>
            <Label className="text-sm font-medium mb-2 block">Theme Mode</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={config.theme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateConfig({ theme: 'light' })}
                className="w-full"
              >
                <Sun className="h-4 w-4 mr-1" />
                Light
              </Button>
              <Button
                variant={config.theme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateConfig({ theme: 'dark' })}
                className="w-full"
              >
                <Moon className="h-4 w-4 mr-1" />
                Dark
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="design" className="p-4 space-y-4">
          <div>
            <Label className="text-sm font-medium mb-3 block">Primary Color</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div
                  className="w-8 h-8 rounded border-2 border-border"
                  style={{ backgroundColor: config.colors.primary }}
                />
                <Input
                  type="color"
                  value={config.colors.primary}
                  onChange={(e) => updateColors('primary', e.target.value)}
                  className="w-20 h-8 p-1 border-0"
                />
                <Input
                  value={config.colors.primary}
                  onChange={(e) => updateColors('primary', e.target.value)}
                  className="flex-1 text-xs"
                  placeholder="#667EEA"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Secondary Color</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div
                  className="w-8 h-8 rounded border-2 border-border"
                  style={{ backgroundColor: config.colors.secondary }}
                />
                <Input
                  type="color"
                  value={config.colors.secondary}
                  onChange={(e) => updateColors('secondary', e.target.value)}
                  className="w-20 h-8 p-1 border-0"
                />
                <Input
                  value={config.colors.secondary}
                  onChange={(e) => updateColors('secondary', e.target.value)}
                  className="flex-1 text-xs"
                  placeholder="#4F46E5"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Accent Color</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div
                  className="w-8 h-8 rounded border-2 border-border"
                  style={{ backgroundColor: config.colors.accent }}
                />
                <Input
                  type="color"
                  value={config.colors.accent}
                  onChange={(e) => updateColors('accent', e.target.value)}
                  className="w-20 h-8 p-1 border-0"
                />
                <Input
                  value={config.colors.accent}
                  onChange={(e) => updateColors('accent', e.target.value)}
                  className="flex-1 text-xs"
                  placeholder="#06B6D4"
                />
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <Label className="text-sm font-medium mb-3 block">Quick Color Presets</Label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { name: 'Blue', primary: '#3B82F6', secondary: '#1E40AF', accent: '#06B6D4' },
                { name: 'Purple', primary: '#8B5CF6', secondary: '#7C3AED', accent: '#A855F7' },
                { name: 'Green', primary: '#10B981', secondary: '#059669', accent: '#34D399' },
                { name: 'Red', primary: '#EF4444', secondary: '#DC2626', accent: '#F87171' },
              ].map((preset, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="p-2 h-auto"
                  onClick={() => updateConfig({ 
                    colors: { 
                      primary: preset.primary, 
                      secondary: preset.secondary, 
                      accent: preset.accent 
                    }
                  })}
                >
                  <div className="w-full">
                    <div className="flex space-x-1 mb-1">
                      <div className="w-2 h-2 rounded" style={{ backgroundColor: preset.primary }} />
                      <div className="w-2 h-2 rounded" style={{ backgroundColor: preset.secondary }} />
                      <div className="w-2 h-2 rounded" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <div className="text-xs">{preset.name}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="layout" className="p-4 space-y-4">
          <div>
            <Label className="text-sm font-medium mb-3 block">Device Preview</Label>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={deviceType === 'mobile' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDeviceType('mobile')}
              >
                <Smartphone className="h-4 w-4" />
              </Button>
              <Button
                variant={deviceType === 'tablet' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDeviceType('tablet')}
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={deviceType === 'desktop' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDeviceType('desktop')}
              >
                <Monitor className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator />

          <div>
            <Label className="text-sm font-medium mb-3 block">Page Management</Label>
            <div className="space-y-2">
              {config.pages.map((page, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">{page}</span>
                  <Badge variant="secondary" className="text-xs">Active</Badge>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="p-4 border-t border-border space-y-2">
        <Button
          onClick={resetToDefaults}
          variant="outline"
          size="sm"
          className="w-full"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset to Defaults
        </Button>
      </div>
    </motion.div>
  );

  return (
    <div className="flex h-screen bg-background">
      <AnimatePresence>
        {showConfigPanel && <ConfigPanel />}
      </AnimatePresence>

      {/* Preview Area */}
      <div className="flex-1 flex flex-col">
        {/* Preview Header */}
        <div className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold">Interactive Preview</h2>
              <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                <Zap className="h-3 w-3 mr-1" />
                Live Editing
              </Badge>
            </div>

            <div className="flex items-center space-x-2">
              {!showConfigPanel && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowConfigPanel(true)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Show Config
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={onBack}
              >
                Back to Configure
              </Button>

              <Button
                onClick={onApprove}
                className="bg-green-600 hover:bg-green-700"
              >
                <Play className="h-4 w-4 mr-2" />
                Generate Project
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Previewing:</span>
              <Badge variant="outline">{config.appName || 'Flutter App'}</Badge>
              <Badge variant="outline" className="capitalize">{config.theme} theme</Badge>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Device:</span>
              <div className="flex border rounded">
                <Button
                  variant={deviceType === 'mobile' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDeviceType('mobile')}
                  className="rounded-r-none"
                >
                  <Smartphone className="h-4 w-4" />
                </Button>
                <Button
                  variant={deviceType === 'tablet' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDeviceType('tablet')}
                  className="rounded-none"
                >
                  <Tablet className="h-4 w-4" />
                </Button>
                <Button
                  variant={deviceType === 'desktop' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDeviceType('desktop')}
                  className="rounded-l-none"
                >
                  <Monitor className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 p-8 overflow-auto bg-gray-50 dark:bg-gray-900">
          <div className={cn("transition-all duration-300", getDeviceClass())}>
            <motion.div
              key={`${config.appName}-${config.colors.primary}-${config.theme}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="shadow-2xl rounded-3xl overflow-hidden"
            >
              <FlutterPreviewFrame appConfig={config} />
            </motion.div>
          </div>

          {/* Live Changes Indicator */}
          <AnimatePresence>
            {hasUnsavedChanges && !isAutoSave && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                className="fixed bottom-4 right-4"
              >
                <Card className="p-4 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4 animate-spin text-orange-500" />
                    <span className="text-sm">Changes pending...</span>
                    <Button size="sm" onClick={manualSave}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}