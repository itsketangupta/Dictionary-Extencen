document.getElementById("search").addEventListener("click", async () => {
    let word = document.getElementById("word").value.trim();
    if (!word) return;

    try {
        let mean = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        let data = await mean.json();

        let meaningData = data[0]?.meanings[0];
        if (!meaningData) {
            document.getElementById("result").innerText = "Not found";
            return;
        }

        let partOfSpeech = meaningData.partOfSpeech || "Unknown";
        let definition = meaningData.definitions[0]?.definition || "Not found";
        let example = meaningData.definitions[0]?.example || "No example available";

        document.getElementById("result").innerHTML = `
        <b>Meaning</b> ${definition}<br>
        <b>Part of Speech:</b> ${partOfSpeech}<br>
        <b>Example:</b> ${example}
    `;
    } catch (err) {
        document.getElementById("result").innerText = "Use correct word";
    }
});
// https://icanhazdadjoke.com/slack