(function() {
    const style = document.createElement('style');
    style.textContent = `
        #launcher-back-button {
            position: fixed;
            top: 10px;
            left: 10px;
            z-index: 10000;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            text-decoration: none;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
        }
        #launcher-back-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.4);
        }
        @media (max-width: 768px) {
            #launcher-back-button {
                padding: 10px 16px;
                font-size: 13px;
            }
        }
    `;
    document.head.appendChild(style);
    
    const backButton = document.createElement('a');
    backButton.id = 'launcher-back-button';
    backButton.href = '/';
    backButton.innerHTML = '← Launcher';
    document.body.appendChild(backButton);
})();
