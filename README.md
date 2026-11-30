
<div>
    <h1 align="center">Car Racing Dodge Game</h1>
    <div align="center">
    <img src="PicOfGame.png"
         alt="My Picture"
         width="200">

  <p><strong>(Picture of the game working!)</strong></p>
</div>


  <p>
        This project is a simple car racing game that I created using
        JavaScript and the p5.js library. The main objective of the game
        is to control a car while avoiding obstacles that appear on the
        road. The player must dodge the incoming obstacles and try to
        survive for as long as possible while earning points. I originally liked the gravity effects that p5.js offered,
        but I found them a little too complicated for the type of game
        I wanted to create. Because of this, I decided to put a new spin
        on the idea and create a car driving game instead. The game includes a player-controlled car, multiple obstacle
        images, moving road lines, a scoring system, and collision
        detection. The player uses the A and D keys to move the car
        left and right. Every time an obstacle passes the player,
        the score increases. If the car hits an obstacle, the game ends.
   </p>
</div>


<hr />

<h2 align="center">Gameplay Video</h2>
<div align="center">
    <a href="https://www.youtube.com/watch?v=QFz_b9NcTrU" target="_blank">
        <img src="https://img.youtube.com/vi/QFz_b9NcTrU/0.jpg"
             alt="Car Racing Game Gameplay"
             width="500">
    </a>

   <p>(Click the thumbnail above to watch my car racing game!)</p>
</div>


<h2>Project Overview</h2>

<p>
    The purpose of this project was to create an entertaining car
    racing game where the player has to avoid obstacles while driving
    down a road. I wanted to make something simple to understand but
    challenging enough to keep the player interested.
</p>

<p>The main features of the game include:</p>

<ul>
    <li><strong>Player Car:</strong> The player controls a car that can move left and right using the A and D keys.</li>
    <li><strong>Obstacles:</strong> Different obstacle images appear on the road and move toward the player.</li>
    <li><strong>Moving Road:</strong> White road lines move downward to create the appearance that the car is driving forward.</li>
    <li><strong>Scoring System:</strong> Players earn points whenever an obstacle passes them.</li>
    <li><strong>Collision Detection:</strong> If the player's car touches an obstacle, the game ends and displays a Game Over message.</li>
</ul>

<hr />

<h2>Challenges and Bugs Fixed</h2>

<p>
    During the development of this game, I faced several challenges
    involving player movement, obstacle generation, and collision
    detection. I had to research different ways to make the game
    function properly.
</p>

<ul>
    <li>
        <strong>Player Movement:</strong>
        I had to make sure the car moved smoothly using the A and D keys
        while preventing it from leaving the game canvas. I used the
        constrain() function to keep the car within the screen.
    </li>

  <li>
        <strong>Obstacle Generation:</strong>
        I used arrays to store different obstacle images and created
        a function that generates new obstacles at random horizontal
        positions.
    </li>

   <li>
        <strong>Collision Detection:</strong>
        I created a method that checks whether the player's car overlaps
        with an obstacle. If a collision happens, the game stops.
    </li>

   <li>
        <strong>Moving Road Lines:</strong>
        I had to make the road lines continuously move downward.
        I used a loop and conditional statements to reset their
        positions after they reach the bottom of the canvas.
    </li>

   <li>
        <strong>Scoring System:</strong>
        I added a score variable that increases whenever an obstacle
        moves past the bottom of the screen.
    </li>
</ul>

<hr />

<h2>Future Improvements and Plans</h2>

<p>
    In the future, I want to make my car racing game more user-friendly
    and enjoyable to play. Although the game currently has basic
    movement, obstacles, and a scoring system, there are several
    improvements I would like to implement to make the overall
    experience better.
</p>

<p>Some of the improvements I plan to make include:</p>

<ul>
    <li>
        <strong>Start Button:</strong>
        Add a start button so players can begin the game whenever
        they are ready instead of having the game start immediately.
    </li>

  <li>
        <strong>Better Collision Detection:</strong>
        Improve the collision system so cars and obstacles do not
        overlap or collide with each other in unintended ways.
    </li>

  <li>
        <strong>More Movement Options:</strong>
        Allow players to move up and down in addition to left and
        right, giving them more control over their car.
    </li>

   <li>
        <strong>Final Score Display:</strong>
        When the game ends, display the player's final score next
        to the "Game Over" message so they can see how well they did.
    </li>

  <li>
        <strong>Restart Button:</strong>
        Add a restart button that allows players to play again
        without having to refresh the entire webpage.
    </li>

  <li>
        <strong>Difficulty Levels:</strong>
        Make the game more challenging over time by increasing
        obstacle speed or adding more obstacles as the player's
        score increases.
    </li>

   <li>
        <strong>Improved User Interface:</strong>
        Improve the appearance of the game by adding clearer
        instructions, menus, and better visual elements.
    </li>

  <li>
        <strong>More Obstacles and Graphics:</strong>
        Add more obstacle types, car designs, and visual effects
        to make the game more interesting.
    </li>
</ul>

<p>
    My overall goal is to make the game easier to understand,
    more interactive, and more enjoyable for anyone who plays it.
    I want to continue improving the game by adding features
    based on what I learn through programming and testing.
</p>

<hr />

<h2>Conclusion</h2>

<p>
    Overall, this project helped me improve my understanding of
    JavaScript and p5.js. I learned how to use classes, objects,
    arrays, loops, conditional statements, and functions to create
    an interactive game. One of the most important things I learned was how to organize
    different parts of a game using classes and methods. I also
    learned how to create collision detection, generate random
    obstacles, and keep track of a player's score. I enjoyed creating this game because it allowed me to take
    an original idea and turn it into something playable.
    There are still improvements I could make in the future,
    such as adding more obstacle types, increasing difficulty,
    and creating a restart button.
</p>

<hr />

<div>
    <h3 align="center">Thanks for checking out my game!</h3>
</div>
