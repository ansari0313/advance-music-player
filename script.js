
const filePicker = document.getElementById('filePicker');
const playlist = document.getElementById('playlist');
const audio = document.getElementById('audio');

let files = [];

filePicker.addEventListener('change', (event) => {
  files = Array.from(event.target.files);
  playlist.innerHTML = '';

  files.forEach((file, index) => {
    const li = document.createElement('li');
    li.textContent = file.name;
    li.addEventListener('click', () => {
      playSong(index);
    });
    playlist.appendChild(li);
  });

  if (files.length > 0) playSong(0);
});

function playSong(index) {
  const file = files[index];
  const url = URL.createObjectURL(file);
  audio.src = url;
  audio.play();
}
