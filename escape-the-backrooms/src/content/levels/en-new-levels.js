export const level011 = {
  id: 36,
  title: 'Escape the Backrooms Level 0.11 Guide: Water Damage',
  pageTitle: 'Escape the Backrooms Level 0.11 Guide: Water Damage, Levers & 415314 Code',
  addressBar: 'escape-the-backrooms-level-0-11-guide',
  description: 'Beat Level 0.11 by following spray-painted arrows through the damaged maze, using the chainsaw on boarded doors, timing all four shutter levers, avoiding Bacteria, and entering the fixed 415314 courtyard code.',
  imageUrl: '/images/levels/level-0-11-water-damage-cover.webp',
  imageAlt: 'Fog-filled, water-damaged corridor in Escape the Backrooms Level 0.11',
  category: 'Main Levels',
  tags: ['Water Damage', 'Bacteria', '415314'],
  isHome: true,
  homePriority: 2,
  isLatest: false,
  sideBarInfo: {
    name: 'Level 0.11 (Water Damage)',
    difficulty: 'Hard / Timed levers and fast Bacteria',
    objectives: 'Follow the spray-painted arrows, use the chainsaw on boarded doors, activate four timed levers, cross the shutter gate, read the courtyard windows, and use code 415314 at the elevator back to Level 8.',
  },
  seo: {
    title: 'Escape the Backrooms Level 0.11 Guide & 415314 Code',
    description: 'Complete Level 0.11 Water Damage guide: spray-painted maze arrows, chainsaw doors, Bacteria hiding spots, four timed levers, co-op timing, and the fixed 415314 elevator code back to Level 8.',
    keywords: 'escape the backrooms level 0.11 guide, level 0.11 water damage, 415314 code, level 0.11 levers, bacteria, courtyard elevator code, level 8 exit',
  },
  detailsHtml: `
    <p>Level 0.11 punishes starting the lever timer too early. We treat the maze, the lever sweep, and the courtyard as separate jobs: get the saw, learn which rooms actually contain levers, then make one clean run at the shutter.</p>

    <nav class="guide-rail" aria-label="Level 0.11 route">
      <a href="#011-saw">01 Chainsaw route</a><a href="#011-levers">02 Lever sweep</a><a href="#011-shutter">03 Shutter timing</a><a href="#011-code">04 Code 415314</a>
    </nav>

    <h3>Level Highlights:</h3>
    <ul>
      <li><strong>Maze route:</strong> spray-painted arrows are the dependable way through the damaged opening maze.</li>
      <li><strong>Readable route:</strong> Water, smoke, leeches, and painted arrows lead through the dark corridor maze.</li>
      <li><strong>Timed gate:</strong> Four levers must remain active long enough to raise the shutter, with a much tighter window in co-op.</li>
      <li><strong>Fixed courtyard code:</strong> The lit-window pattern resolves to 415314.</li>
    </ul>

    <section>
      <h2>Level 0.11 Overview</h2>
      <p>The video begins with the preparation route that feeds into the flooded, decaying corridor section. The first job is to open the storage locker and take the chainsaw. After cutting the correct barrier, the route loads into the actual Water Damage maze. From there the run has three clear phases: follow the environmental trail, open the timed shutter while avoiding Bacteria, then cross the courtyard and unlock the elevator.</p>
      <p>Two details are easy to mix up. The symbol lock and first wooden barrier are the approach to Level 0.11, while the four-lever shutter is the level's main timed puzzle. The optional crowbar opening shown near the start is a return path, not the way forward.</p>
    </section>

    <section>
      <h2 id="011-saw">Open the Locker and Prepare the Chainsaw Route</h2>
      <h3>Read or enter the fixed symbol sequence</h3>
      <p>Set Shadow Quality to High if you want to reveal the projected symbol clues normally. Each numbered clue maps to a shape, and the finished locker sequence is <strong>Square → Circle → Arrow</strong>. The answer is fixed in the current build, so players who already know it do not need to repeat the lighting check.</p>
      <img src="/images/levels/level-36-01.webp" alt="Level 0.11 Square Circle Arrow locker code in Escape the Backrooms" />
      <p>Take the chainsaw from the locker and cut the long plank blocking the forward route. One clean cut creates a gap that can be crossed with a jump and crouch; cutting again opens more of the doorway. Do not spend fuel or time sawing solid sections that are not covering the passage. Some doors in the current release open without being cut even though older routes show boards on them, so test the handle before using the saw.</p>
      <img src="/images/levels/level-36-02.webp" alt="Level 0.11 wooden-door and chainsaw route check" />
    </section>

    <section>
      <h2>Navigate the Damp Corridors Without Losing the Route</h2>
      <h3>Use the level's environmental trail</h3>
      <p>Once the level changes to the dark, wet corridors, stop looking for a single painted sign. The reliable route is a combination of <strong>water on the floor, drifting smoke, leeches, and painted arrows</strong>. When two doors appear, the video takes the left side. Three arrows close together are the clearest confirmation that the lever area is nearby.</p>
      <p>Bacteria begins patrolling around the lever rooms. Its starting facing direction can vary, so seeing its back once does not make the hall safe. It is faster than a running player in this section. Break line of sight early, close a room door if possible, or climb into a vent and wait for the chase audio to fade. Long straight sprints usually end with the entity catching up.</p>
    </section>

    <section>
      <h2 id="011-levers">Solve the Four-Lever Shutter Gate</h2>
      <h3>Find the changing rooms before starting the timer</h3>
      <p>There are <strong>four levers in total</strong>. Two are dependable landmarks—the one beside the shutter and one in a nearby room—while the other two can change after a reset. We always do a quiet lap first and remember the short joins between rooms. It feels slower for thirty seconds, but it saves a full wipe when someone pulls the first lever before the last room is found.</p>
      <div class="timing-card" id="011-shutter"><div><span>SOLO</span><strong>Run the loop; pull the shutter-side lever last.</strong><p>The return time is long enough if you already know the route.</p></div><div><span>CO-OP</span><strong>One player per lever; confirm, then count down together.</strong><p>The window tightens as more players are alive, so do not start on a guess.</p></div></div>
      <p>Every pulled lever slowly returns toward its starting position. If someone is already through, use the lever on the far side to raise the shutter again for the others. Do not sprint into the courtyard until the last person has made it through.</p>
    </section>

    <section>
      <h2 id="011-code">Courtyard Windows and the 415314 Elevator Code</h2>
      <h3>Why the number is not a random keypad guess</h3>
      <p>Look across the Level 188-style courtyard and note the positions of the illuminated windows. The nearby note explains that the window layout is the keypad clue. Once you have reached this point, the answer is fixed:</p>
      <div class="guide-code" aria-label="Elevator code 415314"><span>ELEVATOR CODE</span><strong>415314</strong></div>
      <p>Enter those six digits at the elevator keypad, step inside, and use the elevator to return to Level 8.</p>
      <img src="/images/levels/level-36-03.webp" alt="Level 0.11 illuminated-window clue for elevator code 415314" />
      <p>If the keypad refuses the answer, clear the input completely and enter one digit at a time. If the gate sends the group back to the lever area instead of loading the courtyard, regroup and repeat the intended lever route; community reports show that this transition has occasionally failed after a mistimed or desynchronized co-op attempt.</p>
    </section>

    <section>
      <h2>Version Notes, Bugs, and Optional PC Exploit</h2>
      <p>The final seconds demonstrate a PC-only timing exploit that uses repeated input while holding the border of a windowed game. Freezing the game thread can stop the levers from unwinding long enough to reach the shutter. Treat this as an optional speedrun trick, not the normal solution: it does not translate cleanly to consoles, can change after a patch, and can leave the window or interaction in a bad state.</p>
      <ul>
        <li><strong>Symbols are hard to see:</strong> raise Shadow Quality, then toggle the clue again.</li>
        <li><strong>A lever room looks empty:</strong> check the other open rooms; two useful room locations can change.</li>
        <li><strong>The chainsaw seems unnecessary:</strong> current versions let some wooden doors open normally, but the initial boarded route still requires the tool.</li>
        <li><strong>Bacteria camps the route:</strong> use a vent or closed room instead of trying to outrun it in a straight hall.</li>
      </ul>
    </section>

    <section>
      <h2>Route Facts to Keep in Mind</h2>
      <p>The actual level route begins in a damaged Level 0-style maze. While navigating that maze, spray-painted arrows on the walls are the dependable direction markers. The four timed levers open the gate beyond the main corridor area; the lever after that gate is mainly useful for reopening it for teammates.</p>
      <p>Level 0.11 is reached by staying beyond the boarded passage in the Manila Room long enough to no-clip into it. The furnished rooms can contain supplies including Almond Water, Juice, Energy Bars, Liquid Pain, a flashlight, and a walkie-talkie, but the intended exit after the 415314 elevator is Level 8.</p>
    </section>

    <h2>Escape the Backrooms Level 0.11 Video Walkthrough</h2>
    <iframe src="https://www.youtube.com/embed/VAWosLbO2fA" allowfullscreen></iframe>
  `,
}

export const level421 = {
  id: 37,
  title: 'Escape the Backrooms Level 421 Guide: Plastic Mariana',
  pageTitle: 'Escape the Backrooms Level 421 Guide: Plastic Mariana Walkthrough & Puzzles',
  addressBar: 'escape-the-backrooms-level-421-plastic-mariana-guide',
  description: 'Clear Level 421 by solving the randomized container and flower puzzles, surviving the Scratchers and giant shark, lighting four lighthouses, following the white balls, and scoring in all four hoops.',
  imageUrl: '/images/levels/level-421-plastic-mariana-cover.webp',
  imageAlt: "Bruce's Discovery Center entrance in Escape the Backrooms Level 421 Plastic Mariana",
  category: 'Main Levels',
  tags: ['Plastic Mariana', 'Color Puzzles', 'Ball Pit'],
  isHome: true,
  homePriority: 1,
  isLatest: false,
  sideBarInfo: {
    name: 'Level 421 (Plastic Mariana)',
    difficulty: 'Hard / Random puzzles, Scratchers, and shark',
    objectives: 'Use the M.E.G. card route, solve the numbered-container code, match three flower projections, activate four lighthouses, follow the white-ball circle, and score once in each of the four hoops.',
  },
  seo: {
    title: 'Escape the Backrooms Level 421 Plastic Mariana Guide',
    description: 'Complete Level 421 Plastic Mariana walkthrough covering the random color code, flower projectors, Scratchers, shark ball pit, four lighthouses, white-ball exit, and four basketball hoops.',
    keywords: 'escape the backrooms level 421 guide, plastic mariana walkthrough, level 421 color code, flower puzzle, lighthouse switches, white balls, basketball hoop puzzle, scratcher, giant shark',
  },
  detailsHtml: `
    <p>Level 421 is not difficult because one puzzle is impossible; it is difficult because the game keeps asking you to notice one small thing before you rush on. The container numbers, the flower shapes, the blue ball in the pit, and the last four hoops all punish a “we'll work it out later” run.</p>

    <nav class="guide-rail" aria-label="Level 421 route">
      <a href="#421-code">01 Container code</a><a href="#421-flowers">02 Flower projectors</a><a href="#421-pit">03 Shark and lighthouses</a><a href="#421-hoops">04 Four hoops</a>
    </nav>

    <h3>Level Highlights:</h3>
    <ul>
      <li><strong>Random entrance code:</strong> read four numbered containers and mix the two-color clue with the chart.</li>
      <li><strong>Three-floor flower search:</strong> record each flower shape and its assigned color before returning to the projectors.</li>
      <li><strong>Plastic Mariana:</strong> collect the blue ball on the way, use it carefully to pull the shark off-route, then activate all four lighthouse switches.</li>
      <li><strong>Final test:</strong> follow the white-ball circle and score in each of the four basketball hoops.</li>
    </ul>

    <section>
      <h2>Level 421 Overview</h2>
      <p>Plastic Mariana was added in the August 2026 update and now connects the abandoned M.E.G. bunker route to Overgrowth. The level starts in staff and hospital corridors, continues through Bruce's Discovery Center, then drops into an enormous dark ball pit. The run mixes two color puzzles, Scratchers, a shark encounter, four lighthouse switches, and a final basketball room.</p>
      <p>The safest way to treat the level is as four checkpoints: open the first gate, finish the flower projectors, clear the lighthouse pit, and complete all four hoops. If the team wipes, first confirm which checkpoint reloaded before repeating a puzzle that may already be saved.</p>
    </section>

    <section>
      <h2>Enter Through the Staff Dorm M.E.G. Card Route</h2>
      <h3>Do not take the obvious elevator by mistake</h3>
      <p>From the staff dorm, swipe the M.E.G. card at the side reader shown in the video. The elevator straight ahead connects to other bunker routes and the Hub; it is not the Level 421 entrance. After the side door opens, continue forward, swipe the next reader, then collect the flashlight and food before starting the first code.</p>
    </section>

    <section>
      <h2 id="421-code">Solve the Random Numbered-Container Color Code</h2>
      <h3>Read the container numbers, not the order you find them</h3>
      <p>The first time through, it is very easy to type the colors in the order the camera happens to see them. Do not. The numbers painted around the containers decide the order; the <strong>3 / 1 / 2</strong> markings in this room are a useful reminder that the layout is not the keypad order. Find all four numbered containers, note their colors, then sort your notes from 1 to 4.</p>
      <img src="/images/levels/321.png" alt="Level 421 container-number markings 3, 1, and 2 used to establish color-code order" />
      <p>We nearly read that shot as a literal <strong>321</strong> code. It is not one—those are labels. Three containers show one color; the container with two colors needs the mixing sheet before it joins the sequence.</p>
      <div class="mix-card"><span>QUICK MIX CHECK</span><div><b>Red + Green</b><strong>Yellow</strong></div><div><b>Blue + Green</b><strong>Cyan</strong></div><div><b>Blue + Red</b><strong>Pink</strong></div></div>
      <img src="/images/levels/level-37-01.webp" alt="Level 421 randomized color keypad used after reading the numbered containers" />
      <p>The video's successful sequence—blue, green, red, then cyan/light blue—is only that run's answer. Both the arrangement and the mixed pair can change. If the terminal stays locked, check that the mixed result came from the chart and that the containers were sorted by their printed numbers rather than left-to-right position.</p>
    </section>

    <section>
      <h2 id="421-flowers">Find the Three Flower Clues and Set the Projectors</h2>
      <h3>Record both the shape and the color</h3>
      <p>Past the first gate, take a photo of every flower wall you find. We write “shape + color,” not just “yellow,” because the projector wants the color attached to that exact outline. The locations move between runs; the three target colors remain pink, cyan, and yellow.</p>
      <p>You do not always need to clear every room. Once two flower matches are confirmed, the remaining target color is the one left over. That is the point to head to the second-floor projectors instead of making another risky sweep through Scratcher halls.</p>
      <p>Scratchers patrol these halls. Close a door before working a projector and listen before stepping into a stairwell. The rolling-ball sound can continue when no enemy is immediately beside you, so use sight lines and door movement instead of treating that sound as a perfect proximity warning.</p>
      <p><strong>Pick the hiding place before making noise:</strong> the reliable Level 421 resets are underneath a stretcher, inside the ball pit beside a basketball hoop, or in a room after fully closing its door. A Scratcher is faster once it has locked onto you, so sprinting down an unknown corridor is much less consistent than doubling back to a hide you already checked.</p>
      <img src="/images/levels/level-37-02.webp" alt="Scratcher patrol beside the Level 421 flower-projector gate" />
    </section>

    <section>
      <h2 id="421-pit">Survive Plastic Mariana and Activate Four Lighthouses</h2>
      <h3>Use the switches as progress markers</h3>
      <p>After the projector gate opens, enter the pool area. One of the three pits transports the team into Plastic Mariana. In the main ball pit, find the four lighthouse structures and flip every wall switch to <strong>ON</strong> while watching for the giant shark's movement through the balls.</p>
      <h3>Take the blue ball when the route first passes it</h3>
      <p>Do not run past the blue ball in the first dark stretch of the pit. Walk up until the pickup prompt appears, look slightly down at its centre, and interact. The loose balls love to cover the prompt; if it will not register, take one step sideways and try again instead of mashing the key while running.</p>
      <p>We use the blue ball to buy space, not to win a fight with the shark. Throw it away from the lighthouse you want, wait for the shark to turn, then move immediately. Its pull is short and unreliable, so a lighthouse, staircase, or play structure is still your real safe point. You can also keep the ball for a later hoop.</p>
      <img src="/images/levels/level-37-03.webp" alt="Level 421 lighthouse wall switch inside the Plastic Mariana ball pit" />
      <p>Once the fourth lighthouse is active, wait for the white balls to appear. Follow the moving white trail until it gathers into a circle, then jump into that circle to leave the pit. Do not follow an isolated white ball before all four switches are on; it is the completed trail and circle that mark the exit.</p>
    </section>

    <section>
      <h2 id="421-hoops">Complete the Four Basketball Hoops</h2>
      <h3>Aim below the rim instead of at the backboard center</h3>
      <p>The final room contains four hoops, and the exit requires one successful score in each hoop. Pick up the balls from the floor, stand close enough to keep the arc controlled, then aim slightly below the hoop or low on its frame before throwing. Aiming directly at the middle of the backboard tends to send the ball too high.</p>
      <img src="/images/levels/level-37-04.webp" alt="Level 421 final ball-pit room with the four basketball hoops" />
      <p>Recover missed balls as you move around the room. If a ball is difficult to pick up, change angle and look slightly down rather than spamming the interaction from the same spot. The exit door opens as soon as all four hoops have registered a score.</p>
    </section>

    <section>
      <h2>Multiplayer and Current-Version Notes</h2>
      <p>In co-op, split the flower search by floor and have one player maintain the shape-to-color list. At the projectors, one person reads that list while another changes the colors. In the pit, have the first player who reaches the blue ball call it out and pick it up before the group spreads out; if it is used as bait, say which lighthouse the rest of the team should run to. Call every lighthouse number or landmark as it is activated, then regroup before following the white trail. Assign a hoop to each player in a four-person lobby and call confirmed scores so nobody keeps shooting at an already completed target.</p>
      <ul>
        <li><strong>The opening code fails:</strong> it is randomized; rebuild it from the four numbered displays.</li>
        <li><strong>A flower seems missing:</strong> check all three floors and photograph the wall, not only the room entrance.</li>
        <li><strong>The projector color looks close:</strong> cyan/light blue and the other mixed results must match the game's actual combination.</li>
        <li><strong>The blue ball will not pick up:</strong> stop, aim slightly down at its centre from close range, and change side if surrounding balls are covering the prompt.</li>
        <li><strong>The white trail does not appear:</strong> recheck all four lighthouse switches and make sure each reads ON.</li>
        <li><strong>The basketball door stays shut:</strong> confirm a score registered at every one of the four hoops.</li>
      </ul>
    </section>

    <section>
      <h2>Details Worth Knowing Before the Ball Pit</h2>
      <p>Level 421 is a secret level added in Patch 1.4. Its route runs from the Bunker to Overgrowth through the M.E.G. base, Bruce's Discovery Center, and Plastic Mariana. The first color lock resets every restart: read the four numbered ball chambers from 1 to 4, then use the nearby mixing note for the damaged fourth chamber. Red + green makes yellow, blue + green makes cyan, and blue + red makes pink.</p>
      <p>The flower gate has four indicator lights, with the upper-right light already on; three correct flower lights complete the gate. White resets a flower light, so use it to clear a wrong attempt before rebuilding the color. In Plastic Mariana, a lighthouse, playground, or staircase is safer from the shark than open balls. Do not wander beyond the intended ball-pit boundary: the level can trigger an immediate sanity death there.</p>
    </section>

    <h2>Escape the Backrooms Level 421 Plastic Mariana Video Walkthrough</h2>
    <iframe src="https://www.youtube.com/embed/03LJ0T8gIGQ" allowfullscreen></iframe>
  `,
}
