// Photo and video data with actual files
const mediaItems = [
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (1).jpeg",
      type: "image",
      message: "Pehli baar jab tumhe dekha, dil ne kaha 'yehi hai meri manzil' ❤️",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (2).jpeg",
      type: "image",
      message: "Tumhari muskaan mein chupa hai mera sara jahan 🌟",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (3).jpeg",
      type: "image",
      message: "Har pal tumhare saath, ek khazana hai jo maine paaya 💎",
    },
    {
      src: "WhatsApp Video 2025-08-17 at 23.35.08.mp4",
      type: "video",
      message: "Tumhare saath dance karte hue, lagta hai main aasman mein hoon ☁️",
    },
    {
      src: "WhatsApp Video 2025-08-17 at 23.35.08 (4).mp4",
      type: "video",
      message: "Tumhari hansi ki awaaz, meri duniya ka sabse pyara geet hai 🎵",
    },
    {
      src: "WhatsApp Video 2025-08-17 at 23.35.08 (5).mp4",
      type: "video",
      message: "Har video tumhari, ek kahani hai jo main hamesha sunaunga 📹",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (4).jpeg",
      type: "image",
      message: "Tumhari aankhon mein dekh kar, main apna aaina dhundhta hoon 👀",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (5).jpeg",
      type: "image",
      message: "Tumhare saath har lamha, ek naya savera hai jo aaya 💕",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (6).jpeg",
      type: "image",
      message: "Tumhari yaad mein, meri raatein ujaali ho jati hain ✨",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.35.08 (7).jpeg",
      type: "image",
      message: "Pehli mulaqat - woh pal jo meri zindagi badal gaya forever 💑",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.29.jpeg",
      type: "image",
      message: "Tumhare chehre par jo rang hai, wahi meri khushi ka rang hai 🌈",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.31.jpeg",
      type: "image",
      message: "Tumhari baaton mein jo mithaas hai, wahi meri zindagi ka swaad hai 🍯",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (1).jpeg",
      type: "image",
      message: "Tumhare saath har saans, ek naya ehsaas hai jo milta hai 💫",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (2).jpeg",
      type: "image",
      message: "Tumhari yaad mein, meri har khwahish puri ho jati hai 🌟",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (3).jpeg",
      type: "image",
      message: "Tumhare saath har pal, ek naya sukoon milta hai 🕊️",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (4).jpeg",
      type: "image",
      message: "Tumhari aankhon mein jo chamak hai, wahi meri roshni hai ✨",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (5).jpeg",
      type: "image",
      message: "Tumhare saath har baat, ek naya rang le leti hai 🎨",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (6).jpeg",
      type: "image",
      message: "Tumhari yaad mein, meri har raat ujaali ho jati hai 🌙",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (7).jpeg",
      type: "image",
      message: "Tumhare saath har lamha, ek naya ehsaas hai jo milta hai 💝",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (8).jpeg",
      type: "image",
      message: "Tumhari aankhon mein jo khwab hai, wahi meri manzil hai 🎯",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32 (9).jpeg",
      type: "image",
      message: "Tumhare saath har pal, ek naya savera hai jo aata hai 🌅",
    },
    {
      src: "WhatsApp Image 2025-08-17 at 23.41.32.jpeg",
      type: "image",
      message: "Tumhari yaad mein, meri har khwahish puri ho jati hai 💖",
    }
]

let currentPhotoIndex = 0
let isAutoplay = true
let autoplayInterval
let isMusicPlaying = false

// Initialize the gallery
function initializeGallery() {
  document.getElementById("totalPhotos").textContent = mediaItems.length
  updatePhoto()
  startAutoplay()
  createGrid()

  // Show birthday message after 30 seconds
  setTimeout(() => {
    showBirthdayMessage()
  }, 30000)
}

// Start the gallery
function startGallery() {
  document.getElementById("welcomeScreen").classList.add("hidden")
  setTimeout(() => {
    document.getElementById("welcomeScreen").style.display = "none"
    document.getElementById("galleryContainer").classList.add("active")
    initializeGallery()
    // Start music immediately when gallery opens (after user interaction)
    setTimeout(() => {
      startDefaultMusic()
    }, 1000)
  }, 800)
}

// Update current photo/video
function updatePhoto() {
  const img = document.getElementById("currentImage")
  const video = document.getElementById("currentVideo")
  const message = document.getElementById("photoMessage")
  const counter = document.getElementById("currentPhoto")
  const progress = document.getElementById("progress")

  const currentItem = mediaItems[currentPhotoIndex]

  if (currentItem.type === "video") {
    img.style.display = "none"
    video.style.display = "block"
    video.src = currentItem.src
    video.load()
    video.play()
  } else {
    video.style.display = "none"
    img.style.display = "block"
    img.src = currentItem.src
  }

  message.textContent = currentItem.message
  counter.textContent = currentPhotoIndex + 1

  const progressPercent = ((currentPhotoIndex + 1) / mediaItems.length) * 100
  progress.style.width = progressPercent + "%"

  // Add fade effect
  if (currentItem.type === "video") {
    video.style.opacity = "0"
    setTimeout(() => {
      video.style.opacity = "1"
    }, 100)
  } else {
    img.style.opacity = "0"
    setTimeout(() => {
      img.style.opacity = "1"
    }, 100)
  }
}

// Navigation functions
function nextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % mediaItems.length
  updatePhoto()
}

function previousPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + mediaItems.length) % mediaItems.length
  updatePhoto()
}

// Autoplay functions
function startAutoplay() {
  if (isAutoplay) {
    autoplayInterval = setInterval(nextPhoto, 4000)
  }
}

function stopAutoplay() {
  clearInterval(autoplayInterval)
}

function toggleAutoplay() {
  const btn = document.getElementById("autoplayBtn")
  if (isAutoplay) {
    stopAutoplay()
    isAutoplay = false
    btn.textContent = "▶️ Play"
  } else {
    startAutoplay()
    isAutoplay = true
    btn.textContent = "⏸️ Pause"
  }
}

// Audio functions
function startDefaultMusic() {
  const audio = document.getElementById("backgroundMusic")
  const btn = document.getElementById("musicBtn")
  
  // Ensure audio is loaded and ready
  audio.load()
  audio.volume = 0.7 // Set volume to 70%
  
  // Wait for audio to be ready
  audio.addEventListener('canplaythrough', function() {
    console.log("Audio is ready to play!")
    
    // Try to play the music
    const playMusic = () => {
      audio.play().then(() => {
        isMusicPlaying = true
        btn.textContent = "⏸️ Pause Music"
        console.log("Music started successfully!")
      }).catch(err => {
        console.log("Auto-play prevented, trying again...", err)
        // Try again after a short delay
        setTimeout(() => {
          audio.play().then(() => {
            isMusicPlaying = true
            btn.textContent = "⏸️ Pause Music"
            console.log("Music started on second attempt!")
          }).catch(err2 => {
            console.log("Still blocked, showing play button", err2)
            btn.textContent = "▶️ Play Music"
          })
        }, 1000)
      })
    }
    
    // Start playing
    playMusic()
  }, { once: true })
  
  // If audio is already loaded, try to play immediately
  if (audio.readyState >= 2) {
    audio.play().then(() => {
      isMusicPlaying = true
      btn.textContent = "⏸️ Pause Music"
      console.log("Music started immediately!")
    }).catch(err => {
      console.log("Immediate play failed, waiting for user interaction:", err)
      btn.textContent = "▶️ Play Music"
    })
  }
}

function toggleMusic() {
  const audio = document.getElementById("backgroundMusic")
  const btn = document.getElementById("musicBtn")
  
  if (isMusicPlaying) {
    audio.pause()
    isMusicPlaying = false
    btn.textContent = "▶️ Play Music"
  } else {
    audio.play()
    isMusicPlaying = true
    btn.textContent = "⏸️ Pause Music"
  }
}

function loadMusic(input) {
  const file = input.files[0]
  if (file) {
    const audio = document.getElementById("backgroundMusic")
    const url = URL.createObjectURL(file)
    audio.src = url
    audio.load()
    
    // Show song info
    const songInfo = document.getElementById("songInfo")
    const songName = document.getElementById("songName")
    songName.textContent = file.name
    songInfo.style.display = "block"
    
    // Auto-play the music
    audio.play().then(() => {
      isMusicPlaying = true
      document.getElementById("musicBtn").textContent = "⏸️ Pause Music"
    }).catch(err => {
      console.log("Auto-play prevented:", err)
      // Show play button if auto-play is blocked
      document.getElementById("musicBtn").textContent = "▶️ Play Music"
    })
  }
}

// Fullscreen function
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

// Grid view functions
function createGrid() {
  const grid = document.getElementById("photoGrid")
  mediaItems.forEach((item, index) => {
    const gridItem = document.createElement("div")
    gridItem.className = "grid-photo"
    
    if (item.type === "video") {
      gridItem.innerHTML = `<video src="${item.src}" muted loop><source src="${item.src}" type="video/mp4"></video>`
    } else {
      gridItem.innerHTML = `<img src="${item.src}" alt="Memory ${index + 1}">`
    }
    
    gridItem.onclick = () => {
      currentPhotoIndex = index
      updatePhoto()
      closeGrid()
    }
    grid.appendChild(gridItem)
  })
}

function showGrid() {
  document.getElementById("gridContainer").classList.add("active")
  stopAutoplay()
}

function closeGrid() {
  document.getElementById("gridContainer").classList.remove("active")
  if (isAutoplay) {
    startAutoplay()
  }
}

// Birthday message functions
function showBirthdayMessage() {
  document.getElementById("birthdayMessage").classList.add("active")
  stopAutoplay()
}

function closeBirthdayMessage() {
  document.getElementById("birthdayMessage").classList.remove("active")
  if (isAutoplay) {
    startAutoplay()
  }
}

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowRight":
      nextPhoto()
      break
    case "ArrowLeft":
      previousPhoto()
      break
    case " ":
      e.preventDefault()
      toggleAutoplay()
      break
    case "Escape":
      closeGrid()
      closeBirthdayMessage()
      break
  }
})

// Touch/swipe support for mobile
let touchStartX = 0
let touchEndX = 0

document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX
})

document.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
})

function handleSwipe() {
  const swipeThreshold = 50
  const diff = touchStartX - touchEndX

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      nextPhoto() // Swipe left - next photo
    } else {
      previousPhoto() // Swipe right - previous photo
    }
  }
}

// Add floating hearts animation
function createFloatingHeart() {
  const heart = document.createElement("div")
  heart.innerHTML = "❤️"
  heart.style.position = "fixed"
  heart.style.left = Math.random() * 100 + "vw"
  heart.style.animationDuration = Math.random() * 3 + 2 + "s"
  heart.style.opacity = Math.random()
  heart.style.fontSize = Math.random() * 10 + 10 + "px"
  heart.style.pointerEvents = "none"
  heart.style.zIndex = "999"

  document.body.appendChild(heart)

  setTimeout(() => {
    heart.remove()
  }, 5000)
}

// Create floating hearts periodically
setInterval(createFloatingHeart, 3000)

// Add event listener to start button for music
document.addEventListener('DOMContentLoaded', function() {
  const startButton = document.getElementById('startButton')
  if (startButton) {
    startButton.addEventListener('click', function() {
      // This ensures user interaction before trying to play music
      console.log('User clicked start button - music should work now!')
      
      // Try to start music immediately after user interaction
      setTimeout(() => {
        const audio = document.getElementById("backgroundMusic")
        if (audio) {
          audio.play().then(() => {
            isMusicPlaying = true
            const btn = document.getElementById("musicBtn")
            if (btn) btn.textContent = "⏸️ Pause Music"
            console.log("Music started after button click!")
          }).catch(err => {
            console.log("Music still blocked after button click:", err)
          })
        }
      }, 100)
    })
  }
  
  // Add click event to entire document to enable music
  document.addEventListener('click', function() {
    if (!isMusicPlaying) {
      const audio = document.getElementById("backgroundMusic")
      if (audio && audio.src) {
        audio.play().then(() => {
          isMusicPlaying = true
          const btn = document.getElementById("musicBtn")
          if (btn) btn.textContent = "⏸️ Pause Music"
          console.log("Music started after document click!")
        }).catch(err => {
          console.log("Music still blocked after document click:", err)
        })
      }
    }
  }, { once: true }) // Only trigger once
})
  