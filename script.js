function searchSongs() {
  const query = document.getElementById("searchBox").value;
  fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music`)
    .then(res => res.json())
    .then(data => {
      const results = document.getElementById("results");
      results.innerHTML = "";
      data.results.slice(0, 5).forEach(song => {
        const div = document.createElement("div");
        div.innerHTML = `
          <p>${song.trackName} - ${song.artistName}</p>
          <button onclick="playSong('${song.previewUrl}')">Play Preview</button>
        `;
        results.appendChild(div);
      });
    });
}

function playSong(url) {
  const audio = document.getElementById("audioPlayer");
  audio.src = url;
  audio.play();
}

function playLocalSong(file) {
  const url = URL.createObjectURL(file);
  const audio = document.getElementById("audioPlayer");
  audio.src = url;
  audio.play();
}