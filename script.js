document.addEventListener('DOMContentLoaded', function() {
  const input = document.getElementById('input');
  const output = document.getElementById('output');
  const copyButton = document.querySelector('.copy_button');
  const copyStatus = document.querySelector('.copy-status');

  function convertText(text) {
    return text.toLowerCase().replace(/\s+/g, '_');
  }

  function updateOutput() {
    const convertedText = convertText(input.value);
    output.value = convertedText;
  }

  function copyToClipboard() {
    if (!output.value.trim()) {
      copyStatus.textContent = 'Nothing to copy!';
      copyStatus.style.color = '#e53e3e';
      return;
    }

    output.select();
    output.setSelectionRange(0, 99999);

    try {
      const successful = document.execCommand('copy');
      if (successful) {
        copyStatus.textContent = 'Text copied to clipboard!';
        copyStatus.style.color = '#38a169';
        
        setTimeout(() => {
          copyStatus.textContent = 'Click "Copy" to copy the converted text to clipboard';
          copyStatus.style.color = '#888';
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
      copyStatus.textContent = 'Failed to copy text. Please try again.';
      copyStatus.style.color = '#e53e3e';
    }
  }

  input.addEventListener('input', updateOutput);
  copyButton.addEventListener('click', copyToClipboard);

  output.addEventListener('click', function() {
    this.select();
  });

  updateOutput();
});