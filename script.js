function caesarCipher(text, shift) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char.match(/[a-z]/i)) {
            let code = text.charCodeAt(i);

            if (code >= 65 && code <= 90) {
                char = String.fromCharCode(
                    ((code - 65 + shift + 26) % 26) + 65
                );
            }
            else if (code >= 97 && code <= 122) {
                char = String.fromCharCode(
                    ((code - 97 + shift + 26) % 26) + 97
                );
            }
        }

        result += char;
    }

    return result;
}

function encryptText() {
    let text = document.getElementById("textInput").value;
    let shift = parseInt(document.getElementById("shift").value);

    let encrypted = caesarCipher(text, shift);

    document.getElementById("encryptedOutput").innerText = encrypted;
}

function decryptText() {
    let text =
        document.getElementById("encryptedOutput").innerText;

    let shift = parseInt(document.getElementById("shift").value);

    let decrypted = caesarCipher(text, -shift);

    document.getElementById("decryptedOutput").innerText = decrypted;
}