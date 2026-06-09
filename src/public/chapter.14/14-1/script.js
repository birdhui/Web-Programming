class PaintApp {
    constructor() {
        this.canvas = document.getElementById('drawingCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.isDrawing = false;
        this.currentColor = '#00FF00';
        this.currentLineWidth = 1;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setActiveColor('#00FF00');
        this.updateSelectedColor();
    }
    
    setupEventListeners() {
        // 컬러 팔레트 이벤트
        const colorButtons = document.querySelectorAll('.color-btn');
        colorButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveColor(e.target.dataset.color);
            });
        });
        
        // 캔버스 그리기 이벤트
        this.canvas.addEventListener('mousedown', this.startDrawing.bind(this));
        this.canvas.addEventListener('mousemove', this.draw.bind(this));
        this.canvas.addEventListener('mouseup', this.stopDrawing.bind(this));
        this.canvas.addEventListener('mouseout', this.stopDrawing.bind(this));
        
        // 마우스 좌표 추적
        this.canvas.addEventListener('mousemove', this.updateCoordinates.bind(this));
        
        // 선 굵기 변경
        const textInput = document.getElementById('textInput');
        textInput.addEventListener('input', (e) => {
            const value = parseInt(e.target.value) || 1;
            this.currentLineWidth = Math.max(1, Math.min(50, value));
        });
        
        // 캔버스 지우기
        const clearBtn = document.getElementById('clearBtn');
        clearBtn.addEventListener('click', this.clearCanvas.bind(this));
    }
    
    setActiveColor(color) {
        // 이전 활성 버튼 제거
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // 새 활성 버튼 설정
        const activeBtn = document.querySelector(`[data-color="${color}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        this.currentColor = color;
        this.updateSelectedColor();
    }
    
    updateSelectedColor() {
        const selectedColorDisplay = document.getElementById('selectedColor');
        selectedColorDisplay.style.backgroundColor = this.currentColor;
    }
    
    startDrawing(e) {
        this.isDrawing = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }
    
    draw(e) {
        if (!this.isDrawing) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.lineWidth = this.currentLineWidth;
        this.ctx.lineCap = 'round';
        this.ctx.strokeStyle = this.currentColor;
        
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }
    
    stopDrawing() {
        this.isDrawing = false;
        this.ctx.beginPath();
    }
    
    updateCoordinates(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round(e.clientX - rect.left);
        const y = Math.round(e.clientY - rect.top);
        
        document.getElementById('xCoord').textContent = x;
        document.getElementById('yCoord').textContent = y;
    }
    
    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

// 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    new PaintApp();
});
