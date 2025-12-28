  const playPauseBtn = document.querySelector('.play-pause');
  const playPauseIcon = document.getElementById('play-pause');
  const progressBar = document.getElementById('progress-bar');

  const audio = new Audio('./audio/1.mp3');
  let currSong = 1;

  /* Play / Pause */

  playPauseBtn.addEventListener('click', () => {
    if (audio.paused)
    {
      audio.play();
      playPauseIcon.classList.replace('fa-play', 'fa-pause');

      let element = document.getElementById(`${currSong}`);
      element.classList.replace('fa-play', 'fa-pause');
    }
    else
      {
        audio.pause();
        playPauseIcon.classList.replace('fa-pause', 'fa-play');

        element = document.getElementById(`${currSong}`);
        element.classList.replace('fa-pause', 'fa-play');
    }
  });

  /* Audio loaded */
  audio.addEventListener('loadedmetadata', () => {
    progressBar.value = 0;
  });

  /* Update progress */
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;

    const progress = (audio.currentTime / audio.duration) * 100;
    updateProgress(progress);
  });

  /* Seek */
  progressBar.addEventListener('input', function () {
    const value = this.value;
    audio.currentTime = (value / 100) * audio.duration;
    updateProgress(value);
  });

  /* Progress UI */
  function updateProgress(value) {
    progressBar.value = value;
    progressBar.style.background = `linear-gradient(to right, #1ed760 ${value}%, #333 ${value}%)`;
  }

  audio.addEventListener('ended', () => {
    
    playPauseIcon.classList.replace('fa-pause', 'fa-play');
    updateProgress(0);
    
    if(songOnLoop)
    {
      setTimeout( () => {
        playPauseIcon.classList.replace('fa-play', 'fa-pause');
        audio.play();  
      }, 100 )
    }
  })

  let playMusic = Array.from(document.getElementsByClassName('play-icon'));

  function makeAllPlay ()  {
      playMusic.forEach((iconBox) => {
          const icon = iconBox.querySelector("i")
          icon.classList.replace('fa-pause', 'fa-play');
      })
  }

  let currIndex = null;
  playMusic.forEach((iconBox) => {
    iconBox.addEventListener('click', () => {
      const icon = iconBox.querySelector("i")
      const isPlaying = icon.classList.contains('fa-pause');
      const index = parseInt(icon.id);
      currSong = index;
      const isSameSong = currIndex === index;
      makeAllPlay();
      if (!isSameSong)
      {
        icon.classList.replace('fa-play', 'fa-pause');
        playPauseIcon.classList.replace('fa-play', 'fa-pause');
        audio.src = `./audio/${index}.mp3`
        audio.play();
        currIndex = index;
        updateSongDetail();
      }
      else
        {
          if (isPlaying)
          {
            audio.pause();
            playPauseIcon.classList.replace('fa-pause', 'fa-play');
          }
          else
          {
            audio.play();
            icon.classList.replace('fa-play', 'fa-pause')
            playPauseIcon.classList.replace('fa-play', 'fa-pause')
          }
      }
    })
  })

  // bounce effect
  function bounce(element) {
    element.classList.remove('bounce'); // reset if already present
    void element.offsetWidth;           // reflow (important)
    element.classList.add('bounce');
  }

  // next-song
  playNextSong = () => {
    makeAllPlay();
    
    let nextSong = (currSong+1)%playMusic.length;
    currSong = nextSong == 0 ? playMusic.length : nextSong;
    currIndex = currSong;
    // audio.src = `./audio/${currSong}.mp3`;
    audio.src = order[currSong-1].songPath;
    audio.play();
    updateSongDetail();

    playPauseIcon.classList.replace('fa-play', 'fa-pause');
    let element = document.getElementById(`${currSong}`);
    if(element) element.classList.replace('fa-play', 'fa-pause');
  }

  let forward = document.getElementById('forward');
  forward.addEventListener('click', () => {
    if(songOnLoop)
    {
      audio.currentTime = 0;
      audio.play();
    }
    else
    {
      playNextSong();
    }
    bounce(forward);
  })

  // previous-song
  playPrevSong = () => {
    makeAllPlay();
    
    let prevSong = currSong-1;
    currSong = prevSong == 0 ? 18 : prevSong;
    currIndex = currSong;
    audio.src = `./audio/${currSong}.mp3`;
    audio.play();
    updateSongDetail();

    playPauseIcon.classList.replace('fa-play', 'fa-pause');
    let element = document.getElementById(`${currSong}`);
    if(element) element.classList.replace('fa-play', 'fa-pause');
  }

  let backward = document.getElementById('backward');
  backward.addEventListener('click', () => {
    if(songOnLoop)
    {
      audio.currentTime = 0;
      audio.play();
    }
    else
    {
      playPrevSong();
    }
    bounce(backward);
  })

  allMusic = Array.from(document.getElementsByClassName('rscc-card'));

  // song database
  songs = [
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 1', songImage: './img/image1.png', songPath: './audio/1.mp3' },
    { songTitle: 'FA9LA', songDesc: 'Tis is the descriptio for song 2', songImage: './img/image2.png', songPath: './audio/2.mp3' },
    { songTitle: 'Pal - Pal Talwiinder Verse', songDesc: 'Tis is the descriptio for song 3', songImage: './img/image3.png', songPath: './audio/3.mp3' },
    { songTitle: 'Seet Lehar', songDesc: 'Tis is the descriptio for song 3', songImage: './img/image3.png', songPath: './audio/3.mp3' },
    { songTitle: 'Tum Se', songDesc: 'Tis is the descriptio for song 4', songImage: './img/image4.png', songPath: './audio/4.mp3' },
    { songTitle: 'Dil Musafir', songDesc: 'Tis is the descriptio for song 5', songImage: './img/image5.png', songPath: './audio/5.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 6', songImage: './img/image6.png', songPath: './audio/6.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 7', songImage: './img/image7.png', songPath: './audio/7.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 8', songImage: './img/image8.png', songPath: './audio/8.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 9', songImage: './img/image9.png', songPath: './audio/9.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 10', songImage: './img/image10.png', songPath: './audio/10.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 11', songImage: './img/image11.png', songPath: './audio/11.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 12', songImage: './img/image12.png', songPath: './audio/12.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 13', songImage: './img/image13.png', songPath: './audio/13.mp3' },
    { songTitle: 'Ishq Jalakar - Karvan', songDesc: 'Tis is the descriptio for song 14', songImage: './img/image14.png', songPath: './audio/14.mp3' },
  ]

  let order = [...songs];

  // allMusic.forEach( (element, i) => {
  //   element.getElementsByTagName('img')[0].src = songs[i].songImage;
  //   element.getElementsByClassName('title')[0].innerHTML = songs[i].songTitle;
  // } )


  let shuffle = document.getElementById('shuffle');
  let loop = document.getElementById('loop');
  let songDetails = document.querySelector('.song-detail');

  let songOnLoop = false;
  let songOnShuffle = false;

  function shuffleSong (originalOrder) {
    order = [...originalOrder];
    for(let i=order.length-1; i>0; i--)
    {
      let j = Math.floor( (Math.random())*(i+1) );
      [order[i], order[j]] = [order[j], order[i]];
    }

    return order;
  };

  shuffle.addEventListener('click', () => {
    bounce(shuffle);
    if (!songOnShuffle)
    {
      songOnShuffle = true;
      songOnLoop = false;
      loop.classList.remove('active')
      shuffle.classList.add('active')

      order = shuffleSong(songs);
    }
    else
    {
      songOnShuffle = false;
      shuffle.classList.remove('active')

      order = songs;
    }
  });

  loop.addEventListener( 'click', () => {
    bounce(loop);
    if(!songOnLoop)
      {
        songOnLoop = true;
        songOnShuffle = false;
        shuffle.classList.remove('active')
        loop.classList.add('active')      
    }
    else
      {
      songOnLoop = false;
      loop.classList.remove('active')
    }
  } );

  let songDetail = document.querySelector('.song-detail');
  function updateSongDetail ()
  {
    songDetail.getElementsByTagName('img')[0].src = order[currSong-1].songImage;
    songDetail.getElementsByTagName('h4')[0].innerText = order[currSong-1].songTitle;
    songDetail.getElementsByTagName('p')[0].innerText = order[currSong-1].songDesc;
  }
