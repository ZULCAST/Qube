document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('urlInput');
    const generateBtn = document.getElementById('generateBtn');
    const qrContainer = document.getElementById('qrcode');
    const containerDiv = document.getElementById('qr-container');
    const placeholderText = document.getElementById('placeholder-text');
    const actionsDiv = document.querySelector('.actions');
    const downloadBtn = document.getElementById('downloadBtn');

    let qrCodeObj = null;

    function generateQR() {
        const url = input.value.trim();

        if (!url) {
            input.focus();
            input.style.borderColor = '#ef4444';
            setTimeout(() => input.style.borderColor = '#e5e7eb', 2000);
            return;
        }

        // Limpiar QR anterior
        qrContainer.innerHTML = '';
        placeholderText.style.display = 'none';
        containerDiv.style.border = 'none';
        containerDiv.style.background = 'white';
        containerDiv.classList.add('qr-visible');

        // Generar QR
        qrCodeObj = new QRCode(qrContainer, {
            text: url,
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        actionsDiv.style.display = 'block';
    }

    generateBtn.addEventListener('click', generateQR);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQR();
        }
    });

    downloadBtn.addEventListener('click', () => {
        const img = qrContainer.querySelector('img');
        const canvas = qrContainer.querySelector('canvas');
        let url = '';

        if (img && img.src) {
            url = img.src;
        } else if (canvas) {
            url = canvas.toDataURL('image/png');
        }

        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.download = 'qrcode.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            alert('No se pudo generar la imagen para descargar.');
        }
    });
});
