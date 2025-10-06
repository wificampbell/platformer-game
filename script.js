let startButton; 

let floor; 
let player; 

let enemy; 
let score = 0; 
let collide = false; 
let maxHeight; 

let settingIcon; 
let enemyColor = 'white'; 
let playerColor = 'white'; 
let floorColor = 'black'; 
let gravity = 9.8; 

let screen = 'start'
let backdrop = 'white'; 

let ghost; 
let tombstone; 

let regularButton; 
let regularOn = false;  

let darkModeButton; 
let darkModeOn = false; 

let skyButton; 
let skyOn = false; 

let undergroundButton; 
let undergroundOn = false; 


function setup() 
{
  createCanvas(windowWidth, windowHeight);
  /*black = loadImage("assets/black.jpg");
  white = loadImage("assets/white.jpg");*/
  ghost = loadImage("assets/ghost.jpg");
  tombstone = loadImage("assets/tombstone.jpg");
  //setting = loadImage("assets/setting.jpg");

  floor = new Sprite(windowWidth/2, windowHeight/2); 
  floor.width = windowWidth - 200; 
  floor.height = 1; 
  floor.color = 'black'; 
  floor.collider = 'static'; 

  player = new Sprite(windowWidth/2-(windowWidth/2-120), 320); 
  player.width = 40; 
  player.height = 40; 
  player.collider = 'd'; 
  player.vel.y = 0;
  player.rotationLock = 'true'; 
  
  enemy = new Sprite(windowWidth/2+(windowWidth/2-120), 320); 
  enemy.width = 40; 
  enemy.height = 40; 
  enemy.collider = 'd'; 
  enemy.vel.y = 0;
  enemy.rotationLock = 'true'; 

  textSize(20); 
  settingIcon = new Sprite(-30, -30);
  settingIcon.vel.x = 0; 
  settingIcon.w = 100; 
  settingIcon.h = 40; 
  settingIcon.vel.y = 0;  
  settingIcon.collider = 's'; 
  settingIcon.text = "Settings"; 
  settingIcon.color = "white"; 

  regularButton = new Sprite(-420, -40); 
  regularButton.width = 120; 
  regularButton.height = 40; 
  regularButton.color = 'white';
  regularButton.text = "Regular"; 
  regularButton.collider = 's'; 
  regularButton.vel.y = 0;
  regularButton.roation = 0; 
  
  darkModeButton = new Sprite(-420, -40); 
  darkModeButton.width = 120; 
  darkModeButton.height = 40; 
  darkModeButton.color = 'white';
  darkModeButton.text = "Dark Mode"; 
  darkModeButton.collider = 's'; 
  darkModeButton.vel.y = 0;
  darkModeButton.roation = 0; 

  skyButton = new Sprite(-420, -40); 
  skyButton.width = 120; 
  skyButton.height = 40; 
  skyButton.color = 'white';
  skyButton.text = "Sky"; 
  skyButton.collider = 's'; 
  skyButton.vel.y = 0;
  skyButton.roation = 0; 

  undergroundButton = new Sprite(-420, -40); 
  undergroundButton.width = 150; 
  undergroundButton.height = 40; 
  undergroundButton.color = 'white';
  undergroundButton.text = "Underground"; 
  undergroundButton.collider = 's'; 
  undergroundButton.vel.y = 0;
  undergroundButton.roation = 0; 

  startButton = new Sprite(windowWidth/2, windowHeight/2); 
  startButton.text = 'Start'; 
  startButton.color = 'white'; 
  startButton.w = 100; 
  startButton.h = 70;
  startButton.collider = 's'; 
}

function draw()
  {
    
    background(backdrop);

    if (screen == 'start')
    {
      startGame(); 
    }
    
    if (screen == 'regular')
    {
      regular(); 
    }

    if (screen == 'darkMode')
    {
      darkMode(); 
    }

    if (screen == 'sky')
    {
      //darkModeOn = false; 
      sky(); 
    }

    if (screen == 'underground')
    {
      //darkModeOn = false; 
      underground(); 
    }

    enemy.color = enemyColor; 
    floor.color = floorColor; 
    player.color = playerColor; 
  	world.gravity.y = gravity;

    if ( (screen !== 'start') && (collide == false) )
    {
      noStroke(); 
      settingIcon.pos = {x:60, y:30}; 
    }

  //if settings buttons are pressed
    
    if (settingIcon.mouse.presses())
    {
      settings(); 
      collide = true; 
    }
    if (regularButton.mouse.presses())
    {
      screen = 'regular'; 
      score = 0; 
      collide = false; 
    }

    if (darkModeButton.mouse.presses())
    {
      screen = 'darkMode'; 
      score = 0; 
      collide = false; 
    }

    if (skyButton.mouse.presses())
    {
      screen = 'sky'; 
      score = 0; 
      collide = false; 
    }

    if (undergroundButton.mouse.presses())
    {
      screen = 'underground'; 
      score = 0; 
      collide = false; 
    }

    if (screen !== 'start')
    {
      scoreCount(); 
      movement();
      score = score + 1; 
    } 

  if ( (startButton.mouse.presses()) && (collide == true) && (screen !== 'start') )
  {
    collide = false; 
    screen = screen; 
    movement(); 
    startButton.pos = {x:-100, y:-100}; 
    gravity = 9.8; 
    score = 0; 
  }
    
  }

function scoreCount()
  {
    noStroke(); 
    
    if (collide == false)
    {
      
      if (screen == 'regular')
      {     
        fill('black'); 
        textSize(20);
        text("Score: " + score, windowWidth/2-60, 70);
      }
        
      if (screen == 'darkMode')
      {
        fill('white'); 
        textSize(20);
        text("Score: " + score, windowWidth/2-60, 70);
      }

      if (screen == 'sky')
      {
        fill('black'); 
        textSize(20);
        text("Score: " + score, windowWidth/2-60, 70);
      }

      if (screen == 'underground')
      {
        fill('black'); 
        textSize(20);
        text("Score: " + score, windowWidth/2-60, 70);
      }
      
    }

    if (score >= 0)
    {
      regularOn = true; 
    }
    
    if (score >= 500)
    {
      darkModeOn = true; 
    }

    if (score >= 1000)
    {
      skyOn = true; 
    }

    if (score >= 1500)
    {
      undergroundOn = true; 
    }

    if (windowWidth < 600)
    {
      enemy.vel.x = -9; 
      maxHeight = 130; 
    }
    
    if ( (windowWidth >= 600) && (windowWidth < 1200) )
    {
      enemy.vel.x = -13; 
      maxHeight = 160; 
    }

    else if ( (windowWidth >= 1200) && (windowWidth < 1600) )
    {
      enemy.vel.x = -16; 
      maxHeight = 210; 
    }

    else if ( (windowWidth >= 1600) && (windowWidth <= 2100) )
    {
      enemy.vel.x = -20; 
      maxHeight = 210; 
    }

    stroke(51);
    strokeWeight(0.7); 
    
  }

function regular()
  {
    stroke(51);
    strokeWeight(0.7); 
    
    gravity = 9.8; 
    
    //buttons to go 
    darkModeButton.pos = {x:-100, y:-100}; 
    undergroundButton.pos = {x:-100, y:-100}; 
    skyButton.pos = {x:-100, y:-100}; 
    regularButton.pos = {x:-100, y:-100}; 
    floor.h = 1; 
    
    playerColor = 'white'; 
    enemyColor = 'white'; 
    floorColor = 'black'; 

    if (collide == false)
    {
      floor.pos = {x: windowWidth/2, y:windowHeight/2+200}; 
    }
  }

function movement()
  {
    if (collide == false)
      {
        if (kb.presses("up") || kb.presses('w')) 
        {
          player.vel.y = -6;
        }
      
        if (player.x < windowWidth/2-(windowWidth/2-120))
        {
          player.x = windowWidth/2-(windowWidth/2-120); 
        }
    
        if (player.y < 80)
        {
          player.y = 80; 
        }
      
        if (enemy.x < 50)
        {
          enemy.y = 320 - (50*(enemy.h/40)); 
          enemy.x = random(windowWidth/2+200, windowWidth/2+(windowWidth/2-120));  
          enemy.vel.x = random(-12,-36); 
          enemy.h = random(30,maxHeight);  
        }
      }
      
    else if (collide == true)
    {
      player.x = -100; 
      player.y = -100; 
    }
  
    if (player.collides(enemy))
    {
      collide = true; 
      gravity = 0;
      enemy.vel.x = 0; 
      enemy.pos = {x:-100, y:-100}; 
      player.vel.x = 0; 
      player.pos = {x:-100, y:-100}; 
      floor.pos = {x:-100, y:-100}; 
      settingIcon.pos = {x:-100, y:-100}; 

      if (screen !== 'settings')
      {
        startButton.pos = {x:windowWidth/2, y:windowHeight/2};
        startButton.text = 'Retry'
              player.pos = {x:-100, y:-100}; 
      }

        if (startButton.mouse.presses() && (collide == true))
        {
          screen = screen;
          collide = false; 
        }
      
    }
    
  }

function settings()
  {
    stroke(51);
    strokeWeight(0.7); 
    
    screen = 'settings'; 
    backdrop = 'white'; 
    gravity = 0;
    enemy.vel.x = 0; 
    enemy.pos = {x:-100, y:-100}; 
    player.vel.x = 0; 
    player.pos = {x:-100, y:-100}; 
    floor.pos = {x:-100, y:-100}; 
    startButton.pos = {x:-100, y:-100}; 

    if (regularOn == true)
    {
      regularButton.pos = {x:windowWidth/2+200, y:400}; 
    }
    
    if (darkModeOn == true)
    {
      darkModeButton.pos = {x:windowWidth/2, y:windowHeight/2}; 
    }

    if (skyOn == true)
    {
      skyButton.pos = {x:windowWidth/2-200, y:400}; 
    }

    if (undergroundOn == true)
    {
      undergroundButton.pos = {x:windowWidth/2, y:windowHeight/2+80}; 
    }
    
  }

function darkMode()
  {
    
    if (collide == false)
    {
      player.vel.x = 0;
      playerColor = 'white'; 
      enemyColor = 'white'; 
      floorColor = 'white'; 
      backdrop = 'black'; 
      floor.h = 5; 
      gravity = 9.8; 
      floor.pos = {x: windowWidth/2, y:windowHeight/2+200}; 
      noStroke();
      settingIcon.pos = {x: 60, y:30}; 

      //buttons to go
      darkModeButton.pos = {x:-100, y:-100}; 
      undergroundButton.pos = {x:-100, y:-100}; 
      skyButton.pos = {x:-100, y:-100}; 
      regularButton.pos = {x:-100, y:-100}; 
      
      movement(); 
    }

  }

function sky()
  {
    noStroke(); 
    
    if (collide == false)
    {
      noStroke(); 
      fill('white'); 
      circle(windowWidth/2, windowHeight/2-250, 200);
      circle(windowWidth/2-150, windowHeight/2-180, 200);     
      circle(windowWidth/2+150, windowHeight/2-180, 200);   
      circle(windowWidth/2, windowHeight/2-180, 200);  
      
      player.vel.x = 0;
      playerColor = 'white'; 
      enemyColor = 'gold'; 

      floorColor = 'white'; 
      backdrop = 'lightblue'; 
      floor.h = 5; 
      gravity = 9.8; 

      floor.pos = {x: windowWidth/2, y:windowHeight/2+200}; 
      noStroke(); 
      settingIcon.pos = {x: 60, y:30}; 

      //buttons to go
      darkModeButton.pos = {x:-100, y:-100}; 
      undergroundButton.pos = {x:-100, y:-100}; 
      skyButton.pos = {x:-100, y:-100}; 
      regularButton.pos = {x:-100, y:-100}; 

      
      movement(); 
    }

  }


function startGame()
  {
    floor.pos = {x: -100, y:-100}; 
    settingIcon.pos = {x: -60, y:-30};     
    player.pos = {x:-100, y:-100}; 
    enemy.pos = {x:-100, y:-100}; 
    text("Use the 'w' key or 'up arrow' to jump and avoid obstacles.", windowWidth/2-250, windowHeight/2+100);

    //buttons to go
    darkModeButton.pos = {x:-100, y:-100}; 
    undergroundButton.pos = {x:-100, y:-100}; 
    skyButton.pos = {x:-100, y:-100}; 
    regularButton.pos = {x:-100, y:-100}; 

    if (startButton.mouse.presses() && (screen == 'start'))
    {
      screen = 'regular'; 
      startButton.pos = {x:-100, y:-100};
    }
      
}


function underground()
  {
    if (collide == false)
    { 
      
      player.vel.x = 0;
      playerColor = 'black'; 
      enemyColor = 'black'; 

      floorColor = 'brown'; 
      backdrop = 'brown'; 
      floor.h = 5; 
      gravity = 9.8; 

      floor.pos = {x: windowWidth/2, y:windowHeight/2+200}; 
      noStroke(); 
      settingIcon.pos = {x: 60, y:30}; 

      //buttons to go
      darkModeButton.pos = {x:-100, y:-100}; 
      undergroundButton.pos = {x:-100, y:-100}; 
      skyButton.pos = {x:-100, y:-100}; 
      regularButton.pos = {x:-100, y:-100}; 

      
      movement(); 
    }

  }