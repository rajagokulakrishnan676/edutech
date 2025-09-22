import * as tf from '@tensorflow/tfjs';

class AIProctoringService {
  private model: tf.LayersModel | null = null;
  private videoElement: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private isMonitoring = false;
  private violations: any[] = [];
  private onViolationCallback?: (violation: any) => void;

  async initialize() {
    try {
      // Mock AI model initialization for demo purposes
      // In production, you would load your actual model from a valid path
      console.log('AI Proctoring service initialized (mock mode)');
      // this.model = await tf.loadLayersModel('/models/face-detection-model.json');
    } catch (error) {
      console.error('Failed to load AI model:', error);
      // Fallback to basic monitoring without AI
    }
  }

  async startMonitoring(examId: string, studentId: string, onViolation?: (violation: any) => void) {
    this.onViolationCallback = onViolation;
    this.violations = [];
    
    try {
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 },
        audio: false 
      });

      // Create video element
      this.videoElement = document.createElement('video');
      this.videoElement.srcObject = stream;
      this.videoElement.play();

      // Create canvas for processing
      this.canvas = document.createElement('canvas');
      this.canvas.width = 640;
      this.canvas.height = 480;
      this.context = this.canvas.getContext('2d');

      this.isMonitoring = true;
      this.monitoringLoop(examId, studentId);

      // Monitor tab switches
      this.monitorTabSwitches(examId, studentId);

      // Monitor idle time
      this.monitorIdleTime(examId, studentId);

      return true;
    } catch (error) {
      console.error('Failed to start monitoring:', error);
      return false;
    }
  }

  stopMonitoring() {
    this.isMonitoring = false;
    
    if (this.videoElement && this.videoElement.srcObject) {
      const stream = this.videoElement.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }

    this.videoElement = null;
    this.canvas = null;
    this.context = null;
  }

  private async monitoringLoop(examId: string, studentId: string) {
    if (!this.isMonitoring || !this.videoElement || !this.canvas || !this.context) {
      return;
    }

    // Draw current frame to canvas
    this.context.drawImage(this.videoElement, 0, 0, 640, 480);
    
    // Analyze frame
    await this.analyzeFrame(examId, studentId);

    // Continue monitoring
    setTimeout(() => this.monitoringLoop(examId, studentId), 1000); // Check every second
  }

  private async analyzeFrame(examId: string, studentId: string) {
    if (!this.canvas || !this.context) return;

    try {
      // Get image data
      const imageData = this.context.getImageData(0, 0, 640, 480);
      
      if (this.model) {
        // Use AI model for face detection
        const tensor = tf.browser.fromPixels(imageData).expandDims(0);
        const predictions = await this.model.predict(tensor) as tf.Tensor;
        const results = await predictions.data();
        
        // Process AI results
        this.processAIResults(results, examId, studentId);
        
        tensor.dispose();
        predictions.dispose();
      } else {
        // Fallback to basic detection
        this.basicFaceDetection(imageData, examId, studentId);
      }
    } catch (error) {
      console.error('Frame analysis error:', error);
    }
  }

  private processAIResults(results: Float32Array, examId: string, studentId: string) {
    // Process AI model results
    // This is a simplified example - actual implementation would depend on your model
    const faceCount = results[0]; // Assuming first output is face count
    const confidence = results[1]; // Assuming second output is confidence
    
    if (faceCount > 1) {
      this.reportViolation({
        type: 'multiple-faces',
        examId,
        studentId,
        timestamp: new Date(),
        severity: 'high',
        description: `Multiple faces detected (${Math.round(faceCount)})`,
        confidence: confidence
      });
    } else if (faceCount < 0.5) {
      this.reportViolation({
        type: 'no-face',
        examId,
        studentId,
        timestamp: new Date(),
        severity: 'medium',
        description: 'No face detected in frame',
        confidence: confidence
      });
    }
  }

  private basicFaceDetection(imageData: ImageData, examId: string, studentId: string) {
    // Basic face detection using simple algorithms
    // This is a placeholder - in production you'd use more sophisticated detection
    const data = imageData.data;
    let skinPixels = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Simple skin color detection
      if (r > 95 && g > 40 && b > 20 && 
          Math.max(r, g, b) - Math.min(r, g, b) > 15 &&
          Math.abs(r - g) > 15 && r > g && r > b) {
        skinPixels++;
      }
    }
    
    const skinPercentage = (skinPixels / (imageData.width * imageData.height)) * 100;
    
    if (skinPercentage < 1) {
      this.reportViolation({
        type: 'no-face',
        examId,
        studentId,
        timestamp: new Date(),
        severity: 'medium',
        description: 'Possible absence of face in frame',
        confidence: 0.7
      });
    }
  }

  private monitorTabSwitches(examId: string, studentId: string) {
    let tabSwitchCount = 0;
    
    const handleVisibilityChange = () => {
      if (document.hidden && this.isMonitoring) {
        tabSwitchCount++;
        this.reportViolation({
          type: 'tab-switch',
          examId,
          studentId,
          timestamp: new Date(),
          severity: tabSwitchCount > 3 ? 'high' : 'medium',
          description: `Tab switch detected (${tabSwitchCount} times)`,
          confidence: 1.0
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Cleanup
    setTimeout(() => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, 3600000); // Remove after 1 hour
  }

  private monitorIdleTime(examId: string, studentId: string) {
    let lastActivity = Date.now();
    let idleWarningShown = false;
    
    const resetIdleTimer = () => {
      lastActivity = Date.now();
      idleWarningShown = false;
    };

    const checkIdleTime = () => {
      if (!this.isMonitoring) return;
      
      const idleTime = Date.now() - lastActivity;
      const idleMinutes = idleTime / (1000 * 60);
      
      if (idleMinutes > 5 && !idleWarningShown) {
        this.reportViolation({
          type: 'idle',
          examId,
          studentId,
          timestamp: new Date(),
          severity: 'low',
          description: `Student idle for ${Math.round(idleMinutes)} minutes`,
          confidence: 1.0
        });
        idleWarningShown = true;
      }
      
      setTimeout(checkIdleTime, 30000); // Check every 30 seconds
    };

    // Monitor mouse and keyboard activity
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
      document.addEventListener(event, resetIdleTimer, true);
    });

    checkIdleTime();
  }

  private reportViolation(violation: any) {
    this.violations.push(violation);
    
    if (this.onViolationCallback) {
      this.onViolationCallback(violation);
    }
    
    console.warn('Proctoring violation detected:', violation);
  }

  getViolations() {
    return this.violations;
  }

  getViolationSummary() {
    const summary = {
      total: this.violations.length,
      high: this.violations.filter(v => v.severity === 'high').length,
      medium: this.violations.filter(v => v.severity === 'medium').length,
      low: this.violations.filter(v => v.severity === 'low').length,
      types: {} as Record<string, number>
    };

    this.violations.forEach(v => {
      summary.types[v.type] = (summary.types[v.type] || 0) + 1;
    });

    return summary;
  }
}

export const aiProctoringService = new AIProctoringService();