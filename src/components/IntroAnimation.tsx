import React, { useState, useEffect, useRef } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  originalX: number;
  originalY: number;
}

const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  // 基本状态变量
  const [countdown, setCountdown] = useState(1);
  const [phase, setPhase] = useState(0); // 0: 加载, 1: 完成
  const [skeletonPhase, setSkeletonPhase] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // 引用变量
  const particlesRef = useRef<Particle[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationIdRef = useRef<number>();
  
  // 获取当前时间
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: false 
    });
  };

  // 获取UTC时间
  const getUtcTime = () => {
    const now = new Date();
    return now.toUTCString().split(' ').slice(4, 6).join(' ');
  };

  // 获取当前日期
  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('zh-CN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'long'
    });
  };

  // 生成系统日志
  const getSystemLog = () => {
    const cpu = Math.floor(Math.random() * 20) + 30; // 30-50%
    const mem = (Math.random() * 1 + 1).toFixed(1); // 1.0-2.0GB
    const net = ['SECURE', 'ENCRYPTED', 'STABLE'][Math.floor(Math.random() * 3)];
    return `CPU: ${cpu}% | MEM: ${mem}GB | NET: ${net}`;
  };

  // 状态变量定义
  const [currentTime, setCurrentTime] = useState(getCurrentTime());
  const [utcTime, setUtcTime] = useState(getUtcTime());
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [systemLog, setSystemLog] = useState(getSystemLog());
  const [fps, setFps] = useState(60);
  const [terminalCommands, setTerminalCommands] = useState<string[]>([
    'Connecting to server...',
    'Bypassing firewall...',
    'Establishing secure connection...',
    'Decrypting security protocols...',
    'Access granted. Redirecting...'
  ]);
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [commandDisplayTime, setCommandDisplayTime] = useState(0);
  const [selectedMode, setSelectedMode] = useState('rebirth'); // 'rebirth' or 'stars'
  const [hoveredMode, setHoveredMode] = useState<string | null>(null);
  // 终端输入模拟
  const [terminalInput, setTerminalInput] = useState('');
  const [inputTime, setInputTime] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  // 解码效果
  const [decodedText, setDecodedText] = useState('');
  const [decodeProgress, setDecodeProgress] = useState(0);
  
  // 网络拓扑图状态
  const [networkNodes, setNetworkNodes] = useState([
    { id: 'TOK', x: 80, y: 100, status: 'online' },
    { id: 'LON', x: 300, y: 80, status: 'online' },
    { id: 'NYC', x: 200, y: 150, status: 'online' },
    { id: 'BER', x: 350, y: 150, status: 'online' },
    { id: 'TYO', x: 120, y: 200, status: 'online' },
    { id: 'SHA', x: 250, y: 200, status: 'online' },
    { id: 'YOU', x: 180, y: 250, status: 'online' }
  ]);
  const [pulsePosition, setPulsePosition] = useState(0);
  
  // 系统资源状态
  const [systemResources, setSystemResources] = useState({
    cpu: 78,
    memory: 1.2,
    memoryTotal: 1.6,
    networkUp: 34,
    networkDown: 12,
    diskEncrypt: 82
  });

  // 初始化粒子
  useEffect(() => {
    // 根据屏幕宽度调整粒子数量
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 80 : 120;
    
    const initialParticles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      initialParticles.push({
        id: i,
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        color: '#00ff41',
        originalX: x,
        originalY: y
      });
    }
    particlesRef.current = initialParticles;
  }, []);

  // 鼠标移动追踪
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 倒计时逻辑
  useEffect(() => {
    if (phase === 0 && countdown < 100) {
      const timer = setTimeout(() => {
        setCountdown(prev => prev + 1);
      }, 15);
      return () => clearTimeout(timer);
    } else if (phase === 0 && countdown === 100) {
      setPhase(1);
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [phase, countdown, onComplete]);

  // Skeleton动画
  useEffect(() => {
    const timer = setInterval(() => {
      setSkeletonPhase(prev => (prev + 1) % 100);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  // Canvas渲染
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const draw = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;

      // 绘制粒子连接线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            // 计算连接线的透明度，距离越近越亮
            const opacity = 0.1 + (1 - distance / 100) * 0.2;
            let strokeColor;
            
            if (selectedMode === 'rebirth') {
              // Rebirth模式：绿色连接线
              strokeColor = `rgba(0, 255, 65, ${opacity})`;
            } else {
              // Stars模式：蓝色连接线
              strokeColor = `rgba(0, 255, 255, ${opacity})`;
            }
            
            ctx.beginPath();
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 更新粒子位置
      particles.forEach(p => {
        // 鼠标互动 - 实现视差效果
        const dx = p.x - mousePos.x;
        const dy = p.y - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let newVx = p.vx;
        let newVy = p.vy;
        
        if (distance < 150) {
          // 计算粒子距离鼠标的远近，实现不同层级的移动速度
          const force = (150 - distance) / 150;
          const depth = 1 + (distance / 150) * 0.5; // 远处粒子移动速度较慢
          newVx += (dx / distance) * force * 2 / depth;
          newVy += (dy / distance) * force * 2 / depth;
        }
        
        // 回到原位的力
        const homeDx = p.originalX - p.x;
        const homeDy = p.originalY - p.y;
        newVx += homeDx * 0.01;
        newVy += homeDy * 0.01;
        
        // 摩擦
        newVx *= 0.98;
        newVy *= 0.98;
        
        // 更新粒子位置
        p.x += newVx;
        p.y += newVy;
        p.vx = newVx;
        p.vy = newVy;
      });

      // 绘制粒子
      particles.forEach(p => {
        ctx.save();
        // 计算粒子与鼠标的距离
        const dx = p.x - mousePos.x;
        const dy = p.y - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // 根据距离调整颜色亮度和透明度
        const maxDistance = Math.sqrt(window.innerWidth * window.innerWidth + window.innerHeight * window.innerHeight);
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        
        let color, shadowColor;
        
        if (selectedMode === 'rebirth') {
          // Rebirth模式：绿色生物科技感
          const opacity = 0.3 + (1 - normalizedDistance) * 0.7;
          color = `rgba(0, 255, 65, ${opacity})`;
          shadowColor = `rgba(0, 255, 65, ${opacity * 0.5})`;
        } else {
          // Stars模式：深蓝色星空感
          const opacity = 0.2 + (1 - normalizedDistance) * 0.8;
          color = `rgba(0, 255, 255, ${opacity})`;
          shadowColor = `rgba(0, 255, 255, ${opacity * 0.5})`;
        }
        
        ctx.fillStyle = color;
        ctx.shadowColor = shadowColor;
        ctx.shadowBlur = 5;
        
        // 绘制粒子
        if (selectedMode === 'stars') {
          // 星星形状
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
            const radius = p.size * (i % 2 === 0 ? 1 : 0.5);
            const x = p.x + Math.cos(angle) * radius;
            const y = p.y + Math.sin(angle) * radius;
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.closePath();
        } else {
          // 圆形粒子
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        
        ctx.fill();
        ctx.restore();
      });

      // 绘制灰色色块占位Skeleton Loader
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      // 根据屏幕宽度调整进度条大小
      const isMobile = canvas.width < 768;
      const barWidth = isMobile ? canvas.width * 0.8 : 400;
      const barHeight = isMobile ? 20 : 30;
      const blockCount = isMobile ? 8 : 10;
      const blockWidth = barWidth / blockCount - 4;
      const blockSpacing = 4;
      const progress = countdown / 100;
      const activeBlocks = Math.floor(progress * blockCount);
      
      // 绘制灰色色块占位
      for (let i = 0; i < blockCount; i++) {
        const blockX = centerX - barWidth/2 + i * (blockWidth + blockSpacing);
        
        // 占位色块（灰色）
        const isPlaceholder = i >= activeBlocks;
        const pulseOffset = (skeletonPhase * 0.01) * (blockWidth + blockSpacing) * blockCount;
        const isPulsing = blockX < centerX - barWidth/2 + pulseOffset && 
                          blockX + blockWidth > centerX - barWidth/2 + pulseOffset - 100;
        
        if (isPlaceholder) {
          if (isPulsing) {
            const pulseGradient = ctx.createLinearGradient(
              blockX, 0, blockX + blockWidth, 0
            );
            pulseGradient.addColorStop(0, '#003B00');
            pulseGradient.addColorStop(0.5, '#008F11');
            pulseGradient.addColorStop(1, '#003B00');
            ctx.fillStyle = pulseGradient;
          } else {
            ctx.fillStyle = '#003B00';
          }
        } else {
          // 激活色块（绿色）
          ctx.fillStyle = '#00ff41';
          // 添加发光效果
          ctx.shadowColor = '#00ff41';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
        
        // 绘制圆角矩形
        const radius = 8;
        ctx.beginPath();
        ctx.moveTo(blockX + radius, centerY);
        ctx.lineTo(blockX + blockWidth - radius, centerY);
        ctx.quadraticCurveTo(blockX + blockWidth, centerY, blockX + blockWidth, centerY + radius);
        ctx.lineTo(blockX + blockWidth, centerY + barHeight - radius);
        ctx.quadraticCurveTo(blockX + blockWidth, centerY + barHeight, blockX + blockWidth - radius, centerY + barHeight);
        ctx.lineTo(blockX + radius, centerY + barHeight);
        ctx.quadraticCurveTo(blockX, centerY + barHeight, blockX, centerY + barHeight - radius);
        ctx.lineTo(blockX, centerY + radius);
        ctx.quadraticCurveTo(blockX, centerY, blockX + radius, centerY);
        ctx.fill();
        
        // 绘制圆角边框
        ctx.beginPath();
        ctx.moveTo(blockX + radius, centerY);
        ctx.lineTo(blockX + blockWidth - radius, centerY);
        ctx.quadraticCurveTo(blockX + blockWidth, centerY, blockX + blockWidth, centerY + radius);
        ctx.lineTo(blockX + blockWidth, centerY + barHeight - radius);
        ctx.quadraticCurveTo(blockX + blockWidth, centerY + barHeight, blockX + blockWidth - radius, centerY + barHeight);
        ctx.lineTo(blockX + radius, centerY + barHeight);
        ctx.quadraticCurveTo(blockX, centerY + barHeight, blockX, centerY + barHeight - radius);
        ctx.lineTo(blockX, centerY + radius);
        ctx.quadraticCurveTo(blockX, centerY, blockX + radius, centerY);
        ctx.strokeStyle = '#666666';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // 重置阴影效果
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      }

      // 绘制进度文本 - 实现叙事化
      let mainText = '正在黑入网站中...';
      
      // 根据进度显示不同的文本
      if (progress < 0.3) {
        mainText = 'Establishing secure connection...';
      } else if (progress < 0.7) {
        mainText = 'Decrypting security protocols...';
      } else {
        mainText = 'Access granted. Redirecting...';
      }
      
      // 根据屏幕宽度调整字体大小
      const isMobileDevice = canvas.width < 768;
      const mainFontSize = isMobileDevice ? 18 : 24;
      const commandFontSize = isMobileDevice ? 12 : 14;
      
      // 添加发光效果
      ctx.fillStyle = '#00FF00';
      ctx.font = `${mainFontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 255, 65, 0.5)';
      ctx.shadowBlur = 10;
      
      // 绘制原始文本
      ctx.fillText(mainText, centerX, centerY - (isMobileDevice ? 20 : 30));
      
      // 添加glitch效果
      if (Math.random() > 0.8) {
        ctx.fillStyle = '#008F11';
        ctx.fillText(mainText, centerX + Math.random() * 2 - 1, centerY - (isMobileDevice ? 20 : 30) + Math.random() * 2 - 1);
      }
      if (Math.random() > 0.9) {
        ctx.fillStyle = '#00ff41';
        ctx.fillText(mainText, centerX + Math.random() * 3 - 1.5, centerY - (isMobileDevice ? 20 : 30) + Math.random() * 3 - 1.5);
      }
      
      // 重置阴影效果
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // 绘制终端命令
      ctx.fillStyle = '#00FF00';
      ctx.font = `${commandFontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 255, 65, 0.3)';
      ctx.shadowBlur = 5;
      const currentCommand = terminalCommands[currentCommandIndex];
      // 添加打字效果
      const displayText = currentCommand.substring(0, Math.min(currentCommand.length, Math.floor(commandDisplayTime / 10)));
      ctx.fillText(displayText, centerX, centerY + (isMobileDevice ? 35 : 50));
      
      // 绘制终端输入模拟
      ctx.fillStyle = '#00FFFF';
      ctx.font = `${commandFontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      const inputDisplay = terminalInput + (cursorVisible ? '|' : '');
      ctx.fillText(`> ${inputDisplay}`, centerX, centerY + (isMobileDevice ? 60 : 80));
      
      // 绘制解码效果
      ctx.fillStyle = '#00FF00';
      ctx.font = `${commandFontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(decodedText, centerX, centerY + (isMobileDevice ? 85 : 110));
      
      // 重置阴影效果
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // 绘制全球网络拓扑图（右上角）- 地球仪样式
      const networkTopologyX = canvas.width - 350;
      const networkTopologyY = 100;
      const globeRadius = 120;
      const globeCenterX = networkTopologyX + globeRadius;
      const globeCenterY = networkTopologyY + globeRadius;
      
      // 绘制标题
      ctx.save(); // 保存当前状态
      ctx.fillStyle = '#00FF00';
      ctx.font = '14px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.shadowColor = 'transparent'; // 确保没有阴影导致抖动
      ctx.shadowBlur = 0;
      ctx.imageSmoothingEnabled = false; // 禁用图像平滑，减少抖动
      ctx.fillText('GLOBAL NETWORK', Math.round(globeCenterX), Math.round(networkTopologyY - 30)); // 坐标取整
      ctx.restore(); // 恢复状态
      
      // 绘制地球仪外圈
      ctx.beginPath();
      ctx.arc(globeCenterX, globeCenterY, globeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 255, 65, 0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // 绘制经纬线
      ctx.strokeStyle = 'rgba(0, 255, 65, 0.2)';
      ctx.lineWidth = 1;
      
      // 经线
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI;
        const startX = globeCenterX + Math.cos(angle - Math.PI / 2) * globeRadius;
        const startY = globeCenterY + Math.sin(angle - Math.PI / 2) * globeRadius;
        const endX = globeCenterX + Math.cos(angle + Math.PI / 2) * globeRadius;
        const endY = globeCenterY + Math.sin(angle + Math.PI / 2) * globeRadius;
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
      
      // 纬线
      for (let i = 1; i < 4; i++) {
        const y = globeCenterY - globeRadius + (i / 4) * 2 * globeRadius;
        const halfWidth = Math.sqrt(globeRadius * globeRadius - (y - globeCenterY) * (y - globeCenterY));
        
        ctx.beginPath();
        ctx.moveTo(globeCenterX - halfWidth, y);
        ctx.lineTo(globeCenterX + halfWidth, y);
        ctx.stroke();
      }
      
      // 地球仪上的节点位置（经纬度转换为坐标）
      const globeNodes = [
        { id: 'TOK', lat: 35, lon: 139 },
        { id: 'LON', lat: 51, lon: -0.1 },
        { id: 'NYC', lat: 40, lon: -74 },
        { id: 'BER', lat: 52, lon: 13 },
        { id: 'TYO', lat: 35, lon: 139 },
        { id: 'SHA', lat: 31, lon: 121 },
        { id: 'YOU', lat: 39, lon: 116 } // 北京作为当前位置
      ];
      
      // 转换经纬度到地球仪坐标
      const latLonToXY = (lat: number, lon: number) => {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lon + 180) * Math.PI / 180;
        
        let x = Math.sin(phi) * Math.cos(theta);
        let y = Math.cos(phi);
        let z = Math.sin(phi) * Math.sin(theta);
        
        // 简单的正射投影
        const scale = globeRadius * 0.8;
        return {
          x: globeCenterX + x * scale,
          y: globeCenterY - y * scale,
          visible: z > 0 // 只显示正面的点
        };
      };
      
      // 绘制地球仪上的节点
      globeNodes.forEach(node => {
        const pos = latLonToXY(node.lat, node.lon);
        if (pos.visible) {
          const nodeColor = node.id === 'YOU' ? '#00FFFF' : '#00FF00';
          
          // 绘制节点
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, node.id === 'YOU' ? 8 : 5, 0, Math.PI * 2);
          ctx.fillStyle = nodeColor;
          ctx.shadowColor = nodeColor;
          ctx.shadowBlur = node.id === 'YOU' ? 15 : 8;
          ctx.fill();
          ctx.shadowBlur = 0;
          
          // 绘制标签
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '10px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(node.id, pos.x, pos.y + 12);
        }
      });
      
      // 绘制当前位置的标记
      const youPos = latLonToXY(39, 116);
      if (youPos.visible) {
        ctx.fillStyle = '#00FFFF';
        ctx.font = '12px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('YOUR POSITION', globeCenterX, networkTopologyY + 2 * globeRadius + 20);
      }
      
      // 绘制网络状态信息
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Latency: 24ms | Route: 7 hops`, globeCenterX, networkTopologyY + 2 * globeRadius + 40);
      
      // 绘制系统资源仪表盘（右下角）- 调整位置
      const dashboardX = canvas.width - 450;
      const dashboardY = canvas.height - 220;
      
      // 绘制标题
      ctx.fillStyle = '#00FF00';
      ctx.font = '14px Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('SYSTEM RESOURCES', dashboardX, dashboardY - 20);
      
      // CPU负载
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.fillText(`CPU LOAD`, dashboardX, dashboardY + 10);
      const cpuBarWidth = 150;
      const cpuBarHeight = 20;
      // 背景条
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(dashboardX, dashboardY + 20, cpuBarWidth, cpuBarHeight);
      // 进度条
      ctx.fillStyle = '#00FF00';
      ctx.fillRect(dashboardX, dashboardY + 20, cpuBarWidth * systemResources.cpu / 100, cpuBarHeight);
      // 百分比文本
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${systemResources.cpu}%`, dashboardX + cpuBarWidth + 20, dashboardY + 35);
      
      // 内存使用
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`MEMORY`, dashboardX + 200, dashboardY + 10);
      // 背景条 - 调整宽度
      const memoryBarWidth = 130;
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(dashboardX + 200, dashboardY + 20, memoryBarWidth, cpuBarHeight);
      // 进度条
      const memoryUsage = systemResources.memory;
      const memoryPercent = (memoryUsage / systemResources.memoryTotal) * 100;
      ctx.fillStyle = '#00FF00';
      ctx.fillRect(dashboardX + 200, dashboardY + 20, memoryBarWidth * memoryPercent / 100, cpuBarHeight);
      // 内存文本 - 调整位置
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${systemResources.memory.toFixed(1)}GB/${systemResources.memoryTotal.toFixed(1)}GB`, dashboardX + 200 + memoryBarWidth + 30, dashboardY + 35);
      
      // 网络I/O
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`NETWORK I/O`, dashboardX, dashboardY + 60);
      ctx.fillText(`↑ ${systemResources.networkUp}MB/s`, dashboardX, dashboardY + 80);
      ctx.fillText(`↓ ${systemResources.networkDown}MB/s`, dashboardX, dashboardY + 95);
      
      // 磁盘加密
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`DISK ENCRYPT`, dashboardX + 200, dashboardY + 60);
      // 背景条
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(dashboardX + 200, dashboardY + 70, cpuBarWidth, cpuBarHeight);
      // 进度条
      ctx.fillStyle = '#00FF00';
      ctx.fillRect(dashboardX + 200, dashboardY + 70, cpuBarWidth * systemResources.diskEncrypt / 100, cpuBarHeight);
      // 百分比文本
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${systemResources.diskEncrypt}%`, dashboardX + 200 + cpuBarWidth + 20, dashboardY + 85);
      
      // 加密状态
      ctx.fillStyle = '#00FFFF';
      ctx.font = '12px Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Encryption: AES-256-GCM | Status: ACTIVE`, dashboardX, dashboardY + 130);

      animationIdRef.current = requestAnimationFrame(draw);
    };

    animationIdRef.current = requestAnimationFrame(draw);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [phase, countdown, skeletonPhase, mousePos, selectedMode, terminalCommands, currentCommandIndex, commandDisplayTime, terminalInput, cursorVisible, decodedText, systemResources]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTime());
      setUtcTime(getUtcTime());
      setCurrentDate(getCurrentDate());
      setSystemLog(getSystemLog());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // FPS在59和60之间来回跳动
  useEffect(() => {
    const fpsTimer = setInterval(() => {
      setFps(prevFps => prevFps === 60 ? 59 : 60);
    }, 500);
    return () => clearInterval(fpsTimer);
  }, []);

  // 终端命令滚动效果
  useEffect(() => {
    const progress = countdown / 100;
    let newIndex = currentCommandIndex;
    
    if (progress < 0.2) {
      newIndex = 0;
    } else if (progress < 0.4) {
      newIndex = 1;
    } else if (progress < 0.6) {
      newIndex = 2;
    } else if (progress < 0.8) {
      newIndex = 3;
    } else {
      newIndex = 4;
    }
    
    if (newIndex !== currentCommandIndex) {
      setCurrentCommandIndex(newIndex);
      setCommandDisplayTime(0);
    } else {
      setCommandDisplayTime(prev => prev + 1);
    }
  }, [countdown, currentCommandIndex]);

  // 终端输入模拟和解码效果
  useEffect(() => {
    // 终端输入命令
    const commands = [
      'sudo access --mainframe',
      'decrypt --security-protocol',
      'bypass --firewall',
      'connect --server mainframe-01'
    ];
    
    // 解码效果的目标文本
    const targetText = 'SYSTEM ACCESS GRANTED';
    
    // 终端输入模拟
    const inputTimer = setInterval(() => {
      setInputTime(prev => {
        const currentCommand = commands[Math.floor(prev / 100) % commands.length];
        const newInput = currentCommand.substring(0, Math.min(currentCommand.length, Math.floor(prev / 10)));
        setTerminalInput(newInput);
        return prev + 1;
      });
    }, 50);
    
    // 光标闪烁
    const cursorTimer = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);
    
    // 解码效果
    const decodeTimer = setInterval(() => {
      setDecodeProgress(prev => {
        if (prev < targetText.length) {
          const decoded = targetText.substring(0, prev + 1);
          // 添加一些乱码效果
          const randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
          let displayText = decoded;
          for (let i = decoded.length; i < targetText.length; i++) {
            displayText += randomChars[Math.floor(Math.random() * randomChars.length)];
          }
          setDecodedText(displayText);
          return prev + 1;
        } else {
          setDecodedText(targetText);
          return prev;
        }
      });
    }, 200);
    
    return () => {
      clearInterval(inputTimer);
      clearInterval(cursorTimer);
      clearInterval(decodeTimer);
    };
  }, []);
  
  // 网络拓扑图脉冲动画
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setPulsePosition(prev => (prev + 1) % 100);
    }, 50);
    
    return () => clearInterval(pulseTimer);
  }, []);
  
  // 系统资源实时更新
  useEffect(() => {
    const resourceTimer = setInterval(() => {
      setSystemResources(prev => ({
        ...prev,
        cpu: Math.floor(Math.random() * 10) + 70, // 70-80%
        memory: Math.random() * 0.4 + 1.0, // 1.0-1.4GB
        networkUp: Math.floor(Math.random() * 10) + 30, // 30-40MB/s
        networkDown: Math.floor(Math.random() * 5) + 10, // 10-15MB/s
        diskEncrypt: Math.floor(Math.random() * 5) + 80 // 80-85%
      }));
    }, 2000);
    
    return () => clearInterval(resourceTimer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0"
      />
      
      {/* 左上角 - hzx介绍 */}
      <div className="absolute top-8 left-8 z-20 text-left">
        <div className="mb-2">
          <p className="text-[#00FF00] font-pixel text-sm mb-1">
            LOCAL TIME
          </p>
          <p className="text-[#00FFFF] font-mono text-4xl md:text-5xl">
            {currentTime}
          </p>
        </div>
        <div className="mb-2">
          <p className="text-[#00FF00] font-pixel text-sm mb-1">
            UTC TIME
          </p>
          <p className="text-[#00FFFF] font-mono text-xl">
            {utcTime}
          </p>
        </div>
        <div className="mb-4">
          <p className="text-[#00FFFF] font-mono text-sm">
            {currentDate}
          </p>
        </div>
        <div className="mb-4">
          <p className="text-[#00FF00] font-pixel text-sm mb-1">
            SYSTEM STATUS
          </p>
          <p className="text-[#00FFFF] font-mono text-sm">
            {systemLog}
          </p>
        </div>
        <div className="border-l-2 border-[#00FF00] pl-4">
          <h2 className="text-[#00FF00] font-pixel text-lg mb-2">
            hzx
          </h2>
        </div>
      </div>
      
      {/* 左下角 - 信息展示 */}
      <div className="absolute bottom-8 left-8 z-20 text-left">
        <div className="flex items-start space-x-4">
          <div className="flex flex-col">
            <div className={`w-4 h-4 rounded-full mb-2 ${selectedMode === 'rebirth' ? 'bg-[#00FF00] animate-blink' : 'border-2 border-[#666666]'}`}></div>
            <div className={`w-4 h-4 rounded-full ${selectedMode === 'stars' ? 'bg-[#00FFFF] animate-blink' : 'border-2 border-[#666666]'}`}></div>
          </div>
          <div className="space-y-2">
            <div 
              className={`cursor-pointer ${hoveredMode === 'rebirth' || selectedMode === 'rebirth' ? 'text-[#00FF00]' : 'text-[#666666]'} transition-colors duration-300`}
              onMouseEnter={() => setHoveredMode('rebirth')}
              onMouseLeave={() => setHoveredMode(null)}
              onClick={() => setSelectedMode('rebirth')}
            >
              <p className="font-mono text-lg md:text-xl">
                Rebirth springs from rot
              </p>
            </div>
            <div 
              className={`cursor-pointer ${hoveredMode === 'stars' || selectedMode === 'stars' ? 'text-[#00FFFF]' : 'text-[#666666]'} transition-colors duration-300`}
              onMouseEnter={() => setHoveredMode('stars')}
              onMouseLeave={() => setHoveredMode(null)}
              onClick={() => setSelectedMode('stars')}
            >
              <p className="font-mono text-sm">
                Stars glittering in the night
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-4">
          <p className="text-[#666666] font-mono text-sm">
            1920 × 1080
          </p>
          <p className="text-[#00FF00] font-mono text-sm">
            FPS: {fps}
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntroAnimation;