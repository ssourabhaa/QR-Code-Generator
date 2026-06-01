const form = document.getElementById("qr-code-generator-form");
const qrcodeContainer = document.getElementById("qr-code");

// Call generateQRCode when 'Generate QR Code' button is submitted
form.addEventListener("submit", generateQRCode);

function generateQRCode(event) {

  // Prevent the default behaviour of the form submission to do validations & avoid refreshing of page immediately 
  event.preventDefault(); 

  const url = document.getElementById("input-url").value.trim();
  const imageDimension = parseInt(document.getElementById("input-qr-code-size").value);

  if (!url) {
    alert("Please enter a valid URL");
    return;
  }

  // Clear the previous states of the UI
  clearUI();

  // Generate QR Code using QRCode.js library
  new QRCode(qrcodeContainer, {
    text: url,
    width: imageDimension,
    height: imageDimension,
  });

  // Wait 0.5 second (500ms) to allow the QR Code to generate before displaying the save button.
  setTimeout(() => {
    const qrcodeImage = qrcodeContainer.querySelector("img");
    if (qrcodeImage) {
      createSaveQRCodeButton(qrcodeImage.src);
    }
  }, 500); 

}

function clearUI() {
  qrcodeContainer.innerHTML = "";
  const saveQRCodeButton = document.getElementById("save-qrcode");
  if (saveQRCodeButton) {
    saveQRCodeButton.remove();
  }
}

// Create a button to download generated QR Code as an image
function createSaveQRCodeButton(saveQRCode){
  const saveQRCodeButton = document.createElement("a");
  saveQRCodeButton.id = "save-qrcode";
  saveQRCodeButton.href = saveQRCode;
  saveQRCodeButton.download = "QRCode.png";
  saveQRCodeButton.textContent = "Save QR Code";
  saveQRCodeButton.style.textDecoration = "none";
  saveQRCodeButton.style.fontWeight = "bold";
  saveQRCodeButton.style.color = "#fff";
  saveQRCodeButton.style.backgroundColor = "#33066e";
  saveQRCodeButton.style.display = "block";
  saveQRCodeButton.style.textAlign = "center";
  saveQRCodeButton.style.padding = "10px 50px";
  saveQRCodeButton.style.borderRadius = "10px";
  
  document.body.appendChild(saveQRCodeButton);
};