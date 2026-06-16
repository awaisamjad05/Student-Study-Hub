/**
 * AetherStudy - Web App Core Logic
 */

// Global State
const state = {
  savedStudies: {}, // Saved study guides keyed by lowercase topic name
  currentStudy: null, // The active study guide
  activeTab: 'tab-notes',
  quiz: {
    active: false,
    currentIndex: 0,
    answers: [], // Stores user selections (indices)
    score: 0,
    isCompleted: false
  }
};

// ==========================================
// Pre-compiled Study Guides Database
// ==========================================
const PRE_COMPILED_DB = {
  "photosynthesis": {
    topic: "Photosynthesis",
    notes: [
      {
        id: "sec-introduction",
        title: "1. Introduction to Photosynthesis",
        content: `
          <p><strong>Photosynthesis</strong> is the biological process by which autotrophs (primarily green plants, algae, and cyanobacteria) convert light energy from the sun into chemical energy stored in glucose. This reaction is fundamental to life on Earth, as it provides the primary source of organic energy for ecosystems and releases oxygen as a vital byproduct.</p>
          <p>The overall balanced chemical equation for photosynthesis is:</p>
          <div class="code-math">6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂</div>
          <p>This process takes place inside specialized organelles called <strong>chloroplasts</strong>. Chloroplasts contain stacks of membrane-bound structures called thylakoids (which house the light-absorbing pigments) suspended in a fluid matrix called the stroma.</p>
        `
      },
      {
        id: "sec-light-dep",
        title: "2. The Light-Dependent Reactions",
        content: `
          <p>The first stage of photosynthesis, the <strong>light-dependent reactions</strong>, occurs within the <strong>thylakoid membranes</strong> of the chloroplasts. These reactions require direct solar radiation to split water molecules and generate high-energy carriers.</p>
          <ul>
            <li><strong>Absorption of Light:</strong> Pigments (primarily chlorophyll <em>a</em> and <em>b</em>) absorb photons, excitation of electrons occurs in Photosystem II (PSII) and Photosystem I (PSI).</li>
            <li><strong>Photolysis:</strong> Water molecules are split (photolysis) at PSII to replace excited electrons: <br><em>2H₂O → 4H⁺ + 4e⁻ + O₂</em>. The oxygen gas is released as a metabolic byproduct.</li>
            <li><strong>Electron Transport Chain (ETC):</strong> High-energy electrons flow down an ETC, pumping protons (H⁺) into the thylakoid lumen, creating a proton gradient.</li>
            <li><strong>ATP & NADPH Synthesis:</strong> Protons flow back to the stroma through <strong>ATP Synthase</strong>, generating ATP. Concurrently, NADP⁺ reductase reduces NADP⁺ to NADPH using the terminal electrons from PSI.</li>
          </ul>
          <div class="takeaway-box">
            <h4><i data-lucide="info"></i>Key Takeaway</h4>
            <p>The light-dependent reactions convert physical solar energy into chemical energy in the form of <strong>ATP</strong> and <strong>NADPH</strong>, generating <strong>O₂</strong> as a byproduct.</p>
          </div>
        `
      },
      {
        id: "sec-light-indep",
        title: "3. The Calvin Cycle (Light-Independent)",
        content: `
          <p>The second stage, the <strong>light-independent reactions</strong> (or <strong>Calvin Cycle</strong>), takes place in the <strong>stroma</strong>. It uses the ATP and NADPH generated in the light stage to fix inorganic carbon dioxide into sugars. The cycle proceeds in three main phases:</p>
          <ul>
            <li><strong>Carbon Fixation:</strong> Carbon dioxide (CO₂) is attached to a 5-carbon sugar, Ribulose-1,5-bisphosphate (RuBP), by the enzyme <strong>Rubisco</strong> (ribulose bisphosphate carboxylase-oxygenase). This forms an unstable 6-carbon intermediate that immediately splits into two molecules of 3-phosphoglycerate (3-PGA).</li>
            <li><strong>Reduction Phase:</strong> ATP and NADPH are used to convert the 3-PGA molecules into Glyceraldehyde-3-phosphate (G3P), a high-energy 3-carbon sugar. For every 6 G3P molecules produced, only 1 leaves the cycle to form glucose, while the other 5 go on to the next phase.</li>
            <li><strong>Regeneration of RuBP:</strong> The remaining G3P molecules are restructured using ATP to regenerate RuBP, allowing the cycle to continue.</li>
          </ul>
        `
      },
      {
        id: "sec-limiting-factors",
        title: "4. Limiting Factors",
        content: `
          <p>The rate of photosynthesis is constrained by the resource in shortest supply. The three major limiting factors are:</p>
          <ul>
            <li><strong>Light Intensity:</strong> As light intensity increases, the rate of photosynthesis increases proportionally until a saturation point is reached, where another factor becomes limiting.</li>
            <li><strong>Carbon Dioxide Concentration:</strong> CO₂ is the substrate for carbon fixation. Increasing its concentration increases the rate until Rubisco enzymes are saturated.</li>
            <li><strong>Temperature:</strong> Photosynthesis is enzyme-mediated (e.g., Rubisco, ATP Synthase). The rate increases with temperature up to an optimum point. Beyond this, high temperatures denature enzymes, causing the rate to crash.</li>
          </ul>
        `
      }
    ],
    mcqs: [
      {
        question: "Where do the light-dependent reactions of photosynthesis take place?",
        options: [
          "Thylakoid membrane",
          "Stroma",
          "Mitochondrial matrix",
          "Cytoplasm"
        ],
        answer: 0,
        explanation: "The light-dependent reactions occur within the thylakoid membranes where pigment-complexes (photosystems) and the electron transport chain are embedded."
      },
      {
        question: "Which pigment primarily absorbs light during photosynthesis?",
        options: [
          "Carotenoids",
          "Chlorophyll a",
          "Anthocyanins",
          "Xanthophylls"
        ],
        answer: 1,
        explanation: "Chlorophyll a is the primary photosynthetic pigment in plants, absorbing red and blue light most efficiently while reflecting green light."
      },
      {
        question: "What are the primary products of the light-dependent reactions that are used in the Calvin Cycle?",
        options: [
          "Glucose and Oxygen",
          "Carbon Dioxide and Water",
          "ATP and NADPH",
          "RuBP and Rubisco"
        ],
        answer: 2,
        explanation: "ATP and NADPH are the chemical energy carriers generated during the light reactions. They are exported to the stroma to power the Calvin Cycle."
      },
      {
        question: "Which enzyme catalyzes the first step of carbon fixation in the Calvin Cycle?",
        options: [
          "ATP Synthase",
          "Rubisco",
          "Amylase",
          "Pepsin"
        ],
        answer: 1,
        explanation: "Rubisco (Ribulose-1,5-bisphosphate carboxylase-oxygenase) is the enzyme responsible for fixing carbon dioxide into RuBP, forming 3-PGA."
      },
      {
        question: "What is the main source of oxygen released during photosynthesis?",
        options: [
          "Water",
          "Carbon Dioxide",
          "Glucose",
          "Chlorophyll"
        ],
        answer: 0,
        explanation: "During the light reactions, water molecules are split (photolysis) to replace excited electrons in Photosystem II, generating oxygen gas as a byproduct."
      }
    ],
    shortQuestions: [
      {
        question: "Describe the role of Rubisco in the Calvin Cycle.",
        answer: "Rubisco is the key enzyme that catalyzes the first step of the Calvin Cycle: Carbon Fixation. It binds inorganic carbon dioxide (CO₂) to the 5-carbon sugar RuBP, yielding an unstable 6-carbon molecule that splits into two 3-carbon PGA molecules. It is widely considered the most abundant enzyme on Earth.",
        concepts: ["Carbon Fixation", "RuBP binding", "forming PGA"]
      },
      {
        question: "Explain the process of photolysis and its significance in photosynthesis.",
        answer: "Photolysis is the splitting of water molecules utilizing light energy absorbed by Photosystem II. The reaction is: 2H₂O → 4H⁺ + 4e⁻ + O₂. Its significance is twofold: it provides replacement electrons to Photosystem II so photosynthesis can continue, and it releases oxygen into the atmosphere, which supports aerobic organisms.",
        concepts: ["Water splitting", "Photosystem II electrons", "Oxygen release"]
      },
      {
        question: "Differentiate between the light-dependent and light-independent reactions of photosynthesis.",
        answer: "Light-dependent reactions occur in the thylakoid membrane, require direct light energy, split water to produce oxygen, and create ATP and NADPH. Light-independent reactions (Calvin Cycle) occur in the stroma, do not require direct light, and use the ATP and NADPH from the first stage to fix CO₂ into glucose.",
        concepts: ["Thylakoid vs Stroma", "Light requirements", "Energy production vs carbon fixation"]
      },
      {
        question: "What is the absorption spectrum of chlorophyll, and how does it relate to the green color of plants?",
        answer: "The absorption spectrum shows that chlorophyll absorbs light waves in the blue (430-450 nm) and red (640-660 nm) ranges. It reflects green light waves (around 500-550 nm). Because green light is reflected rather than absorbed, plants appear green to the human eye.",
        concepts: ["Red and blue absorption", "Green reflection", "Wavelengths"]
      },
      {
        question: "How does temperature affect the rate of photosynthesis?",
        answer: "Photosynthesis relies on metabolic enzymes (like Rubisco). At low temperatures, kinetic energy is low and reactions are slow. As temperature rises, rate increases until the optimum temperature. Beyond this point, thermal energy disrupts hydrogen and ionic bonds, denaturing the enzymes and causing the rate of photosynthesis to plummet.",
        concepts: ["Enzyme kinetics", "Optimum temperature", "Enzyme denaturation"]
      }
    ]
  },
  "python programming": {
    topic: "Python Programming",
    notes: [
      {
        id: "py-intro",
        title: "1. Python Overview & Basic Syntax",
        content: `
          <p><strong>Python</strong> is a high-level, interpreted, general-purpose programming language. Created by Guido van Rossum and first released in 1991, Python's design philosophy emphasizes code readability, achieved through its notable use of significant indentation.</p>
          <p>Python is dynamically typed and garbage-collected. It supports multiple programming paradigms, including structured (particularly procedural), object-oriented, and functional programming. Here is a simple program structure:</p>
          <div class="code-math">
# Dynamic variable binding<br>
user_name = "Student"<br>
print(f"Hello, {user_name}!")
          </div>
        `
      },
      {
        id: "py-types",
        title: "2. Standard Data Types",
        content: `
          <p>Python provides several built-in data types that represent different forms of information. They are divided into <strong>mutable</strong> (can be altered after creation) and <strong>immutable</strong> (cannot be modified) objects:</p>
          <ul>
            <li><strong>Numeric:</strong> <code>int</code> (integers), <code>float</code> (decimals), and <code>complex</code>.</li>
            <li><strong>Sequences:</strong> <code>str</code> (character strings, immutable), <code>list</code> (ordered collections, mutable), and <code>tuple</code> (ordered collections, immutable).</li>
            <li><strong>Mappings:</strong> <code>dict</code> (unordered key-value stores, mutable keys must be immutable).</li>
            <li><strong>Sets:</strong> <code>set</code> (unordered collection of unique items, mutable).</li>
          </ul>
        `
      },
      {
        id: "py-control",
        title: "3. Control Flow & Loops",
        content: `
          <p>Control flow structures allow programs to execute instructions conditionally or repeatedly based on evaluation states:</p>
          <ul>
            <li><strong>Conditionals:</strong> Python uses <code>if</code>, <code>elif</code>, and <code>else</code> keywords. Indentation is mandatory to define blocks:
              <br><code>if x > 10:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("High")</code>
            </li>
            <li><strong>Loops:</strong>
              <ul>
                <li><code>for</code> loops iterate over elements of any sequence (lists, tuples, strings):
                  <br><code>for item in [1, 2, 3]:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(item)</code>
                </li>
                <li><code>while</code> loops execute as long as a boolean expression evaluates to True.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "py-funcs",
        title: "4. Functions & OOP Principles",
        content: `
          <p>Reusable code blocks are declared using the <code>def</code> keyword. Functions can accept arguments and return parameters using the <code>return</code> keyword:</p>
          <div class="code-math">
def add_numbers(a, b):<br>
&nbsp;&nbsp;&nbsp;&nbsp;return a + b
          </div>
          <p><strong>Object-Oriented Programming (OOP)</strong> is fully supported in Python. Classes are blueprints created using the <code>class</code> keyword. The constructor is declared as <code>__init__</code>, and all instance methods must accept <code>self</code> as the first argument, representing the current instance.</p>
        `
      }
    ],
    mcqs: [
      {
        question: "Which of the following is an immutable data type in Python?",
        options: [
          "List",
          "Tuple",
          "Dictionary",
          "Set"
        ],
        answer: 1,
        explanation: "Tuples are immutable sequences in Python; their contents cannot be changed or reordered after instantiation."
      },
      {
        question: "How does Python define blocks of code in conditionals and functions?",
        options: [
          "Curly braces {}",
          "Indentation",
          "Parentheses ()",
          "Semicolons"
        ],
        answer: 1,
        explanation: "Python uses significant whitespace and indentation (typically 4 spaces) to define code blocks instead of structural delimiters like braces."
      },
      {
        question: "What is the output of print(type(5 / 2)) in Python 3?",
        options: [
          "<class 'int'>",
          "<class 'float'>",
          "<class 'double'>",
          "<class 'number'>"
        ],
        answer: 1,
        explanation: "In Python 3, division (/) always returns a float, so 5/2 evaluates to 2.5, which is of type float."
      },
      {
        question: "Which keyword is used to declare a function in Python?",
        options: [
          "function",
          "def",
          "func",
          "define"
        ],
        answer: 1,
        explanation: "The 'def' keyword is shorthand for 'define' and is used to start function declarations in Python."
      },
      {
        question: "What is the primary purpose of the __init__ method in a Python class?",
        options: [
          "To clean up memory allocations",
          "To initialize instance attributes when created",
          "To declare static class methods",
          "To import external library modules"
        ],
        answer: 1,
        explanation: "The __init__ method is Python's constructor. It runs automatically when a new class instance is instantiated, setting up initial properties."
      }
    ],
    shortQuestions: [
      {
        question: "What is the difference between a list and a tuple in Python?",
        answer: "Lists are mutable, meaning elements can be added, updated, or removed after creation, and are enclosed in brackets `[1, 2]`. Tuples are immutable, meaning their elements cannot be changed once defined, making them faster and safer for fixed data, and are enclosed in parentheses `(1, 2)`.",
        concepts: ["Mutability vs Immutability", "Syntax differences", "Use cases"]
      },
      {
        question: "Explain the concept of PEP 8.",
        answer: "PEP 8 (Python Enhancement Proposal 8) is the style guide for writing clean, readable Python code. It outlines conventions for naming variables, class layouts, indentations (4 spaces), line length limits (79 chars), and imports, ensuring consistency across codebases.",
        concepts: ["Style guide", "Readability", "Indentation conventions"]
      },
      {
        question: "What are list comprehensions and how are they structured?",
        answer: "List comprehensions offer a concise way to create lists from existing iterables. The syntax is: `[expression for item in iterable if condition]`. For example: `[x*2 for x in range(5)]` creates the list `[0, 2, 4, 6, 8]`, replacing longer multi-line for loops.",
        concepts: ["Concise list creation", "Shorthand syntax", "Iterable loops"]
      },
      {
        question: "Describe how exception handling is implemented in Python.",
        answer: "Python uses `try`, `except`, `else`, and `finally` blocks. Code prone to errors goes in the `try` block. If an error occurs, execution jumps to the matching `except` block. `else` runs if no error occurs, and `finally` executes unconditionally for cleanup.",
        concepts: ["Try-except blocks", "Graceful crash prevention", "Finally cleanup"]
      },
      {
        question: "What is the difference between '==' and 'is' in Python?",
        answer: "The '==' operator checks for equality, comparing the values of two objects to see if they are equal. The 'is' operator checks for identity, verifying if both variables refer to the exact same object memory location (`id(a) == id(b)`).",
        concepts: ["Value equality", "Object identity", "Memory references"]
      }
    ]
  },
  "french revolution": {
    topic: "French Revolution",
    notes: [
      {
        id: "fr-causes",
        title: "1. Causes of the Revolution",
        content: `
          <p>The <strong>French Revolution</strong> (1789–1799) was a watershed period of radical social and political upheaval in France. The absolute monarchy was dismantled due to deep structural issues:</p>
          <ul>
            <li><strong>Social Inequality:</strong> French society was divided into three Estates. The First Estate (Clergy) and Second Estate (Nobility) enjoyed tax exemptions and massive privileges. The Third Estate (98% of the population, including peasants and the bourgeoisie) bore the entire tax burden.</li>
            <li><strong>Financial Crisis:</strong> France faced bankruptcy due to costly wars (including the American Revolution) and royal extravagance.</li>
            <li><strong>Famine & Price Hikes:</strong> A series of severe winter crop failures in 1788 led to massive bread shortages and soaring prices, causing widespread starvation.</li>
          </ul>
        `
      },
      {
        id: "fr-events",
        title: "2. Outbreak & Key Phases",
        content: `
          <p>The revolution progressed rapidly from initial reform assemblies to extreme radicalism:</p>
          <ul>
            <li><strong>Estates-General & Tennis Court Oath:</strong> In June 1789, locked out of the assembly, Third Estate delegates declared themselves the National Assembly and swore not to disband until France had a constitution.</li>
            <li><strong>Storming of the Bastille (July 14, 1789):</strong> Citizens stormed the prison fortress in search of gunpowder, marking a violent popular entry into the revolution.</li>
            <li><strong>Declaration of Rights (August 1789):</strong> The Assembly drafted the <em>Declaration of the Rights of Man and of the Citizen</em>, guaranteeing liberty, equality, and fraternity.</li>
            <li><strong>Reign of Terror (1793–1794):</strong> Led by Maximilien Robespierre and the Committee of Public Safety, the state executed tens of thousands of suspected counter-revolutionaries by guillotine.</li>
          </ul>
          <div class="takeaway-box">
            <h4><i data-lucide="info"></i>Key Slogan</h4>
            <p>The defining values of the Revolution were <strong>Liberté, Égalité, Fraternité</strong> (Liberty, Equality, Fraternity).</p>
          </div>
        `
      },
      {
        id: "fr-impact",
        title: "3. Consequences & Rise of Napoleon",
        content: `
          <p>The execution of King Louis XVI and Queen Marie Antoinette led to coalitions of European monarchies attacking France. The instability of the subsequent Directory government ended in 1799 when general <strong>Napoleon Bonaparte</strong> seized power in a coup d'état.</p>
          <p>The revolution replaced absolute monarchy with ideas of individual rights, democratic representation, and secular nationalism, restructuring European history permanently.</p>
        `
      }
    ],
    mcqs: [
      {
        question: "Which group made up the Third Estate in pre-revolutionary France?",
        options: [
          "The Clergy",
          "The Nobility",
          "Commoners, peasants, and bourgeoisie",
          "The Royal Household"
        ],
        answer: 2,
        explanation: "The Third Estate represented 98% of the population, comprised of peasants, merchants, and wealthy middle-class professionals, with no aristocratic privileges."
      },
      {
        question: "What occurred on July 14, 1789, representing the start of the violent revolution?",
        options: [
          "The Execution of Louis XVI",
          "The Storming of the Bastille",
          "The Tennis Court Oath",
          "The Reign of Terror"
        ],
        answer: 1,
        explanation: "Citizens of Paris stormed the Bastille fortress, representing royal tyranny and housing gunpowder, which is celebrated as Bastille Day."
      },
      {
        question: "Who was the leader of the Committee of Public Safety during the Reign of Terror?",
        options: [
          "Napoleon Bonaparte",
          "Maximilien Robespierre",
          "Jean-Paul Marat",
          "Marquis de Lafayette"
        ],
        answer: 1,
        explanation: "Maximilien Robespierre headed the Committee of Public Safety and executed thousands of perceived enemies of the state in 1793-1794."
      },
      {
        question: "What was the official slogan of the French Revolution?",
        options: [
          "Liberty, Property, Safety",
          "Liberty, Equality, Fraternity",
          "Peace, Land, Bread",
          "No Taxation without Representation"
        ],
        answer: 1,
        explanation: "Liberté, Égalité, Fraternité (Liberty, Equality, Fraternity) was the official motto summarizing revolutionary goals."
      },
      {
        question: "Which military commander ended the revolutionary period by taking power in a 1799 coup?",
        options: [
          "Louis XVIII",
          "Napoleon Bonaparte",
          "Klemens von Metternich",
          "Charles de Gaulle"
        ],
        answer: 1,
        explanation: "Napoleon Bonaparte seized control as First Consul in the Coup of 18 Brumaire, transitioning France into a military empire."
      }
    ],
    shortQuestions: [
      {
        question: "What were the three Estates in pre-revolutionary France?",
        answer: "The First Estate was the Clergy, the Second Estate was the Nobility (both groups were tax-exempt and owned most land), and the Third Estate made up 98% of the population, consisting of peasants, urban workers, and the wealthy bourgeoisie, who paid all taxes but had no political voice.",
        concepts: ["First: Clergy", "Second: Nobility", "Third: Peasants/Bourgeoisie"]
      },
      {
        question: "Explain the significance of the Tennis Court Oath.",
        answer: "Locked out of the Estates-General by the King, representatives of the Third Estate declared themselves the National Assembly. They met on an indoor tennis court and swore not to disband until they drafted a written constitution for France, asserting that political power lay with the people, not the monarch.",
        concepts: ["Third Estate assembly", "Written constitution oath", "Challenging royal sovereignty"]
      },
      {
        question: "What was the Reign of Terror and why did it happen?",
        answer: "The Reign of Terror (1793-1794) was a radical phase led by Robespierre's Committee of Public Safety. It occurred to defend the revolution from internal royalist rebellions and external invasions by executing anyone suspected of treason, resulting in over 17,000 official executions.",
        concepts: ["Robespierre leadership", "Guillotine executions", "Defense against counter-revolution"]
      },
      {
        question: "How did financial crises lead to the outbreak of the revolution?",
        answer: "France was bankrupt due to wars (supporting American independence) and lavish court spending. When agricultural crops failed in 1788, the cost of food doubled, leading to inflation and starvation. King Louis XVI was forced to call the long-dormant Estates-General to approve new taxes, initiating the political struggle.",
        concepts: ["War debts", "Crop failures and bread inflation", "Estates-General calling"]
      },
      {
        question: "What were the key lasting impacts of the French Revolution on global history?",
        answer: "The revolution destroyed the absolute feudal system in France, introduced the modern concept of human rights (via the Declaration of Rights), separated church and state, ignited nationalism across Europe, and inspired democratic movements worldwide.",
        concepts: ["End of feudalism", "Secular nationalism", "Global democratic inspiration"]
      }
    ]
  },
  "quantum mechanics": {
    topic: "Quantum Mechanics",
    notes: [
      {
        id: "qm-duality",
        title: "1. Wave-Particle Duality",
        content: `
          <p><strong>Quantum Mechanics</strong> is the branch of physics dealing with the behavior of matter and light at the atomic and subatomic scale. The foundational concept is <strong>wave-particle duality</strong>.</p>
          <p>All matter displays both wave and particle characteristics. While classical physics treats light as a wave and electrons as particles, quantum experiments (like the Double-slit experiment) prove that light behaves as discrete packets of energy (photons) under some conditions, and electrons construct interference patterns under others.</p>
        `
      },
      {
        id: "qm-schrodinger",
        title: "2. The Schrödinger Equation",
        content: `
          <p>Unlike classical mechanics where a particle has a definite position, in quantum mechanics, a system is described by a wave function (ψ). The equation governing how this wave function changes over time is the <strong>Schrödinger Equation</strong>:</p>
          <div class="code-math">iħ(∂/∂t)Ψ = ĤΨ</div>
          <p>According to Max Born's interpretation, the square of the amplitude of the wave function (|ψ|²) represents the <strong>probability density</strong> of finding the particle at a specific location.</p>
        `
      },
      {
        id: "qm-heisenberg",
        title: "3. Heisenberg's Uncertainty Principle",
        content: `
          <p>Formulated by Werner Heisenberg, the <strong>Uncertainty Principle</strong> states that there is a fundamental limit to the precision with which certain pairs of physical properties, known as complementary variables (such as position and momentum), can be known simultaneously.</p>
          <div class="code-math">Δx · Δp ≥ h / 4π</div>
          <p>This is not a limitation of experimental equipment, but a fundamental property of quantum systems; a particle's wave-like nature prevents it from having a defined position and momentum at the same time.</p>
        `
      }
    ],
    mcqs: [
      {
        question: "Which principle states that physical systems can exist in multiple states simultaneously until measured?",
        options: [
          "Superposition",
          "Entanglement",
          "Uncertainty Principle",
          "Exclusion Principle"
        ],
        answer: 0,
        explanation: "Quantum superposition states that a physical system exists in all theoretical configurations until observation collapses the wave function."
      },
      {
        question: "What does the square of the Schrödinger wave function (|Ψ|²) represent?",
        options: [
          "Kinetic energy of the particle",
          "Probability density of finding a particle",
          "Linear momentum of the particle",
          "Angular rotation speed"
        ],
        answer: 1,
        explanation: "According to the Born interpretation, |Ψ|² gives the probability density of finding the quantum particle at a specific coordinate."
      },
      {
        question: "According to the Heisenberg Uncertainty Principle, which two variables cannot be measured simultaneously with infinite precision?",
        options: [
          "Mass and Charge",
          "Position and Momentum",
          "Spin and Velocity",
          "Gravity and Time"
        ],
        answer: 1,
        explanation: "Position (x) and momentum (p) are conjugate variables; narrowing the uncertainty of one increases the uncertainty of the other."
      },
      {
        question: "What quantum phenomenon describes two particles having states that are immediately correlated regardless of distance?",
        options: [
          "Quantum Tunneling",
          "Quantum Superposition",
          "Quantum Entanglement",
          "Thermal Emission"
        ],
        answer: 2,
        explanation: "Quantum Entanglement links two or more particles such that measurement of one determines the state of the other instantly."
      },
      {
        question: "Which historical experiment demonstrated that electrons behave like waves by creating interference bands?",
        options: [
          "Double-slit experiment",
          "Michelson-Morley experiment",
          "Oil drop experiment",
          "Gold foil experiment"
        ],
        answer: 0,
        explanation: "The double-slit experiment demonstrated that firing individual electrons through two slits creates interference bands, proving wave-particle duality."
      }
    ],
    shortQuestions: [
      {
        question: "Explain the concept of wave-particle duality.",
        answer: "Wave-particle duality is the quantum concept that all subatomic entities (like photons and electrons) exhibit both wave and particle behaviors. Under specific measurement conditions, they act as localized packets of energy (particles), whereas in other environments (like diffraction), they behave as spread-out waves.",
        concepts: ["Wave and particle properties", "Scale of occurrence", "Experimental variance"]
      },
      {
        question: "What is the physical meaning of the Heisenberg Uncertainty Principle?",
        answer: "It asserts that you cannot measure both the exact position (x) and momentum (p) of a particle simultaneously. Mathematically, Δx · Δp ≥ h / 4π. It indicates that quantum objects are wave-packets, meaning a highly localized wave-packet has no defined wavelength (momentum), and a pure wave has no defined position.",
        concepts: ["Conjugate variables", "Fundamental system limit", "Wave-packet nature"]
      },
      {
        question: "Briefly explain the paradox of Schrödinger's Cat.",
        answer: "Schrödinger's Cat is a thought experiment showing the absurdity of quantum Copenhagen interpretation applied to daily life. A cat is in a box with a radioactive trigger. Until opened, the atom is in a superposition of decayed/not decayed, implying the cat is simultaneously alive and dead until an observer collapses the state.",
        concepts: ["Thought experiment", "Superposition collapse", "Observer role"]
      },
      {
        question: "What is quantum entanglement and why did Einstein call it 'spooky action at a distance'?",
        answer: "Entanglement is when two particles share a single quantum state. Measuring one instantly forces the other into a corresponding state, no matter how far apart. Einstein called it 'spooky' because it suggests faster-than-light state transitions, which challenged classical concepts of local realism.",
        concepts: ["Unified quantum state", "Instant state resolution", "Locality violation"]
      },
      {
        question: "How does quantum tunneling work?",
        answer: "In classical physics, a particle cannot cross a barrier if its kinetic energy is less than the barrier's potential. In quantum mechanics, because the particle is represented by a wave function, its probability wave decays exponentially inside the barrier but remains non-zero. If the barrier is thin, the particle has a probability of appearing on the other side.",
        concepts: ["Classical energy barrier", "Non-zero probability wave", "Thin barriers"]
      }
    ]
  },
  "microeconomics": {
    topic: "Microeconomics",
    notes: [
      {
        id: "me-supply",
        title: "1. Supply and Demand",
        content: `
          <p><strong>Microeconomics</strong> is the social science that studies the implications of individual human action, specifically about how those decisions affect the utilization and distribution of scarce resources.</p>
          <p>At the center of microeconomics is the model of <strong>Supply and Demand</strong>:</p>
          <ul>
            <li><strong>Law of Demand:</strong> As the price of a good increases, the quantity demanded decreases (ceteris paribus).</li>
            <li><strong>Law of Supply:</strong> As the price of a good increases, the quantity supplied increases.</li>
            <li><strong>Market Equilibrium:</strong> The point where the quantity demanded equals the quantity supplied, establishing a stable price.</li>
          </ul>
        `
      },
      {
        id: "me-elasticity",
        title: "2. Price Elasticity",
        content: `
          <p><strong>Price Elasticity of Demand</strong> measures the responsiveness of quantity demanded to changes in price. It is calculated as:</p>
          <div class="code-math">Elasticity (Ed) = % Change in Quantity Demanded / % Change in Price</div>
          <ul>
            <li><strong>Elastic (Ed > 1):</strong> Consumers are highly sensitive to price changes (e.g., luxury items).</li>
            <li><strong>Inelastic (Ed < 1):</strong> Consumers buy similar quantities despite price adjustments (e.g., life-saving medications).</li>
          </ul>
        `
      },
      {
        id: "me-structures",
        title: "3. Market Structures",
        content: `
          <p>Firms operate in different competitive environments which determine pricing power and efficiency:</p>
          <ul>
            <li><strong>Perfect Competition:</strong> Many sellers, homogeneous products, price takers, no barriers to entry (e.g., wheat farming).</li>
            <li><strong>Monopolistic Competition:</strong> Many sellers, differentiated products, some pricing power, low barriers.</li>
            <li><strong>Oligopoly:</strong> Few dominant sellers, high barriers, interdependent pricing strategies (e.g., airlines).</li>
            <li><strong>Monopoly:</strong> One seller controls the entire market, unique product, extreme entry barriers.</li>
          </ul>
        `
      }
    ],
    mcqs: [
      {
        question: "If a 10% increase in price causes quantity demanded to fall by 25%, demand is:",
        options: [
          "Inelastic",
          "Elastic",
          "Unitary elastic",
          "Perfected inelastic"
        ],
        answer: 1,
        explanation: "Elasticity = %ΔQd / %ΔP = -25% / 10% = |-2.5|. Since the absolute value is greater than 1, demand is elastic."
      },
      {
        question: "What is the point where quantity demanded matches quantity supplied?",
        options: [
          "Consumer surplus",
          "Deadweight loss",
          "Market equilibrium",
          "Price floor"
        ],
        answer: 2,
        explanation: "Market equilibrium occurs at the intersection of supply and demand curves, where buyers and sellers agree on price and quantity."
      },
      {
        question: "A market structure with only a single supplier and blocked entry is a:",
        options: [
          "Perfect competition",
          "Monopoly",
          "Oligopoly",
          "Monopolistic competition"
        ],
        answer: 1,
        explanation: "A monopoly represents a market structure with a single firm selling a unique product with absolute barriers to entry."
      },
      {
        question: "Which of the following describes the loss in total economic welfare due to market distortion (like a tax)?",
        options: [
          "Consumer surplus",
          "Deadweight loss",
          "Producer surplus",
          "Opportunity cost"
        ],
        answer: 1,
        explanation: "Deadweight loss is the reduction in net economic efficiency when a tax, tariff, or price control prevents mutually beneficial trades."
      },
      {
        question: "According to the Law of Demand, when the price of a product falls, what happens?",
        options: [
          "Demand increases",
          "Quantity demanded increases",
          "Supply decreases",
          "Quantity supplied increases"
        ],
        answer: 1,
        explanation: "A fall in price causes a movement along the demand curve, resulting in an increase in quantity demanded, not a shift of the demand curve itself."
      }
    ],
    shortQuestions: [
      {
        question: "Define price elasticity of demand and state how it is calculated.",
        answer: "Price elasticity of demand measures the responsiveness of quantity demanded to changes in price. It is calculated as: % Change in Quantity Demanded / % Change in Price. If Ed > 1, demand is elastic; if Ed < 1, demand is inelastic.",
        concepts: ["Responsiveness to price", "Calculation formula", "Elastic vs inelastic thresholds"]
      },
      {
        question: "What is market equilibrium and how does a market adjust if price is above equilibrium?",
        answer: "Market equilibrium is the price-quantity point where quantity demanded equals quantity supplied. If the price is above equilibrium, quantity supplied exceeds quantity demanded, creating a surplus. Sellers must lower prices to clear excess inventory, driving the price back down to equilibrium.",
        concepts: ["Qd equals Qs", "Surplus creation", "Downward price adjustment"]
      },
      {
        question: "Differentiate between a shift in demand and a movement along a demand curve.",
        answer: "A movement along the curve is caused solely by a change in the product's price, changing 'quantity demanded'. A shift in the entire curve is caused by external factor changes (like consumer income, preferences, or substitute prices), changing 'demand'.",
        concepts: ["Price-driven movement", "External factor shift", "Qd vs demand definitions"]
      },
      {
        question: "Contrast perfect competition and monopoly market structures.",
        answer: "Perfect competition features many small firms, identical products, no barriers to entry, and firms are price takers. A monopoly features a single firm, unique products with no close substitutes, blocked barriers to entry, and the firm is a price maker.",
        concepts: ["Firm count", "Product type", "Pricing power & barriers"]
      },
      {
        question: "Explain the concept of consumer surplus.",
        answer: "Consumer surplus is the economic measure of consumer benefit. It is calculated as the difference between the maximum price consumers are willing to pay for a good and the actual market price they pay, represented by the area below the demand curve and above the market price line.",
        concepts: ["Willingness to pay vs actual price", "Demand curve area", "Benefit measure"]
      }
    ]
  },
  "plate tectonics": {
    topic: "Plate Tectonics",
    notes: [
      {
        id: "pt-drift",
        title: "1. Continental Drift & Tectonic Plates",
        content: `
          <p>The theory of <strong>Plate Tectonics</strong> states that Earth's outer shell, the lithosphere, is divided into several large, rigid slabs of rock called tectonic plates. These plates glide over the ductile asthenosphere beneath them.</p>
          <p>Tectonic theory built upon Alfred Wegener's 1912 hypothesis of <strong>Continental Drift</strong>, which proposed that all continents were once assembled into a supercontinent called Pangaea. Continental drift was confirmed in the 1960s with the discovery of seafloor spreading at mid-ocean ridges.</p>
        `
      },
      {
        id: "pt-boundaries",
        title: "2. Types of Plate Boundaries",
        content: `
          <p>Most seismic and volcanic activity occurs along plate boundaries. There are three primary boundary interactions:</p>
          <ul>
            <li><strong>Divergent Boundaries:</strong> Plates pull apart. Magma rises from the mantle, cools, and forms new oceanic crust (e.g., Mid-Atlantic Ridge, East African Rift).</li>
            <li><strong>Convergent Boundaries:</strong> Plates collide. If one is oceanic, it subducts (sinks) beneath the lighter continental plate into the mantle, forming deep trenches and volcanic arcs (e.g., Andes Mountains). If two continental plates collide, they buckle to form mountain ranges (e.g., Himalayas).</li>
            <li><strong>Transform Boundaries:</strong> Plates slide horizontally past each other, creating massive friction. No crust is created or destroyed, but sudden releases of stress generate major earthquakes (e.g., San Andreas Fault).</li>
          </ul>
        `
      },
      {
        id: "pt-driving",
        title: "3. Mantle Convection",
        content: `
          <p>The primary driving force behind plate tectonic movement is <strong>mantle convection</strong>. Heat from Earth's core causes hot, lower-density mantle rock to slowly rise. As it reaches the upper mantle, it cools, increases in density, and sinks.</p>
          <p>This convective cycle exerts lateral forces on the lithosphere (slab pull and ridge push), slowly sliding tectonic plates at rates of 2 to 10 centimeters per year.</p>
        `
      }
    ],
    mcqs: [
      {
        question: "Which type of boundary is characterized by plates sliding horizontally past each other?",
        options: [
          "Convergent Boundary",
          "Divergent Boundary",
          "Transform Boundary",
          "Subduction Zone"
        ],
        answer: 2,
        explanation: "At transform boundaries, plates slide laterally, creating friction and faults without forming or destroying lithosphere."
      },
      {
        question: "Who was the scientist that first proposed the Continental Drift hypothesis in 1912?",
        options: [
          "Harry Hess",
          "Alfred Wegener",
          "Charles Darwin",
          "Charles Lyell"
        ],
        answer: 1,
        explanation: "Alfred Wegener proposed Continental Drift based on fossil matches and continental shapes, but lacked a physical mechanism for plate movement."
      },
      {
        question: "What main driving force moves tectonic plates across the Earth's surface?",
        options: [
          "Mantle convection currents",
          "Ocean currents",
          "Centrifugal force of Earth's rotation",
          "Gravitational pull of the Moon"
        ],
        answer: 0,
        explanation: "Thermal convection currents in the mantle circulate hot and cold rock, exerting friction drag to slide tectonic plates."
      },
      {
        question: "Where is new oceanic crust continuously created?",
        options: [
          "Deep ocean trenches",
          "Divergent boundaries / Mid-ocean ridges",
          "Transform faults",
          "Continental shield complexes"
        ],
        answer: 1,
        explanation: "At divergent boundaries (mid-ocean ridges), plates pull apart, allowing magma to rise, cool, and create new basaltic floor."
      },
      {
        question: "Which tectonic process forms deep ocean trenches?",
        options: [
          "Subduction at convergent boundaries",
          "Rifting at divergent boundaries",
          "Strike-slip faulting",
          "Fold mountain uplifting"
        ],
        answer: 0,
        explanation: "Subduction occurs when a denser oceanic plate is forced down under another plate, creating deep-sea trenches."
      }
    ],
    shortQuestions: [
      {
        question: "List and explain the three main types of plate boundaries.",
        answer: "The three types are: (1) Divergent boundaries, where plates pull apart and form new crust, (2) Convergent boundaries, where plates collide, causing subduction or mountain building, and (3) Transform boundaries, where plates grind horizontally past each other, causing earthquakes.",
        concepts: ["Divergent: pull apart", "Convergent: collide", "Transform: slide past"]
      },
      {
        question: "What is mantle convection and how does it drive plate tectonics?",
        answer: "Mantle convection is the thermal circulation of hot rock in Earth's mantle. Radioactive decay heats rock near the core, causing it to expand and rise. Near the crust, it cools and sinks. This motion acts as a conveyor belt, dragging lithospheric plates along with it.",
        concepts: ["Thermal circulation in mantle", "Rising hot/sinking cold rock", "Friction drag on lithosphere"]
      },
      {
        question: "Describe the process of subduction and its geologic consequences.",
        answer: "Subduction occurs at convergent boundaries when a dense oceanic plate collides with a lighter plate and is forced down into the mantle. This melting forms magma plumes, causing volcanic arcs, deep trenches, and intense seismic activity.",
        concepts: ["Colliding plate forced down", "Melting crust", "Volcanoes, trenches, and earthquakes"]
      },
      {
        question: "What is paleomagnetism and how did it help confirm seafloor spreading?",
        answer: "Paleomagnetism is the study of magnetic alignment in rocks. As magma cools at mid-ocean ridges, iron minerals align with Earth's magnetic field. Symmetrical bands of normal and reversed magnetic polarity parallel to the ridge confirmed new crust is created and pushed outward.",
        concepts: ["Iron alignment in cooling rock", "Symmetrical magnetic stripes", "Outward crust spreading proof"]
      },
      {
        question: "Explain why earthquakes are concentrated along plate boundaries.",
        answer: "Earthquakes occur when stress built up by friction along faults is suddenly released. Tectonic plates grind, collide, or rip apart along boundary margins, making these zones of structural contact the sites of greatest stress accumulation.",
        concepts: ["Friction buildup", "Sudden stress release", "Structural contact margins"]
      }
    ]
  }
};

// ==========================================
// Dynamic Generator Engine
// ==========================================
function generateCustomStudy(topic) {
  const cleanTitle = topic.trim();
  
  // Custom templates to build study notes dynamically
  const notes = [
    {
      id: "custom-intro",
      title: `1. Introduction to ${cleanTitle}`,
      content: `
        <p><strong>${cleanTitle}</strong> represents a key concept within its field of study, forming the basis for numerous academic investigations and structural analyses. Understanding the fundamental nature of <strong>${cleanTitle}</strong> is critical for researchers, professionals, and students aiming to address modern problems associated with this domain.</p>
        <p>The primary scope of <strong>${cleanTitle}</strong> covers its core definitions, historic milestones, and operational principles. Experts emphasize that neglecting the basic properties of this topic leads to errors in advanced modeling and implementation.</p>
      `
    },
    {
      id: "custom-principles",
      title: `2. Core Principles & Mechanisms`,
      content: `
        <p>Analyzing <strong>${cleanTitle}</strong> reveals several critical underlying mechanisms that govern how it behaves. These processes are categorized by their inputs, transfer channels, and output actions:</p>
        <ul>
          <li><strong>System Initialization:</strong> The initial conditions required for <strong>${cleanTitle}</strong> parameters to align. Without proper calibration, the system experiences high entropy.</li>
          <li><strong>Processing Dynamics:</strong> How energy, information, or elements interact. During this phase, variables are transformed according to set regulatory patterns.</li>
          <li><strong>Feedback Loop integration:</strong> System adjustments based on outputs, helping <strong>${cleanTitle}</strong> stabilize when external variables fluctuate.</li>
        </ul>
        <div class="takeaway-box">
          <h4><i data-lucide="info"></i>Key Takeaway</h4>
          <p>The structural efficiency of <strong>${cleanTitle}</strong> depends heavily on keeping balance between system inputs and environmental constraints.</p>
        </div>
      `
    },
    {
      id: "custom-apps",
      title: `3. Practical Applications & Limitations`,
      content: `
        <p>In the real world, the principles of <strong>${cleanTitle}</strong> find broad application across industries and scientific fields. For example, developers, engineers, and strategists apply its models to optimize complex workflows, reduce operating overheads, and build predictive algorithms.</p>
        <p>However, several limiting factors impact the implementation of <strong>${cleanTitle}</strong>:</p>
        <ul>
          <li><strong>Variable Volatility:</strong> Unpredicted changes in secondary parameters can cause systems to fall out of equilibrium.</li>
          <li><strong>Scaling Limits:</strong> Models that perform efficiently at a small scale can experience failures when expanded to industrial levels.</li>
          <li><strong>Data/Resource Scarcity:</strong> Lack of precise inputs inhibits Rubisco-like optimization, causing delays.</li>
        </ul>
      `
    }
  ];

  const mcqs = [
    {
      question: `What is the primary function or objective of ${cleanTitle}?`,
      options: [
        "To serve as a baseline framework for systemic analysis",
        "To eliminate all entropy from experimental observations",
        "To isolate variables from any external environmental factors",
        "To catalyze reactions without engaging in chemical changes"
      ],
      answer: 0,
      explanation: `${cleanTitle} primarily acts as an analytical baseline or core structural framework in its corresponding field of study, enabling controlled investigations.`
    },
    {
      question: `Which of the following elements is MOST critical to the execution of ${cleanTitle}?`,
      options: [
        "High levels of external resistance",
        "Consistent regulatory input and parameter alignment",
        "Complete reduction of active catalysts",
        "Static boundary conditions"
      ],
      answer: 1,
      explanation: `For ${cleanTitle} to function efficiently, parameters must align and receive constant feedback or regulatory inputs.`
    },
    {
      question: `A major challenge faced when implementing or studying ${cleanTitle} is:`,
      options: [
        "Unpredictable variable interactions and scaling limitations",
        "A complete lack of academic literature",
        "Insufficient electron charge density",
        "Excess availability of baseline resources"
      ],
      answer: 0,
      explanation: `Scaling and multi-variable interaction volatility remain key challenges in both theoretical and practical applications of ${cleanTitle}.`
    },
    {
      question: `In academic research, how is ${cleanTitle} typically categorized?`,
      options: [
        "As a purely speculative philosophical dogma",
        "As an empirical discipline driven by structured variables",
        "As a closed system with zero thermodynamic interaction",
        "As a sub-component of cellular mitochondrial decay"
      ],
      answer: 1,
      explanation: `${cleanTitle} is investigated through empirical pathways, establishing models based on reproducible variables and observations.`
    },
    {
      question: `Which scenario best illustrates the practical application of ${cleanTitle}?`,
      options: [
        "Isolating a specimen in a vacuum with zero heat transfer",
        "Optimizing process workflows using its core structural principles",
        "Doubling the electrical input without monitoring current resistance",
        "Declaring an experimental outcome before collecting baseline readings"
      ],
      answer: 1,
      explanation: `Practical implementation of ${cleanTitle} focuses on system optimization, workflow improvements, or resolving specific mechanical hurdles.`
    }
  ];

  const shortQuestions = [
    {
      question: `Provide a brief definition of ${cleanTitle} and its primary objective.`,
      answer: `${cleanTitle} refers to the system, theory, or methodology utilized to structure, analyze, or execute processes in its domain. Its primary objective is to optimize performance, establish clear causal patterns, and provide a standardized model for researchers and practitioners alike.`,
      concepts: ["System definition", "Performance optimization", "Standardized modeling"]
    },
    {
      question: `What are the core components that make up the system of ${cleanTitle}?`,
      answer: `The system of ${cleanTitle} is characterized by three main components: (1) baseline inputs or initial conditions, (2) the core processing or transformation mechanisms (which govern operations), and (3) measurable outputs or qualitative feedback. These components operate in a continuous cycle to maintain stability.`,
      concepts: ["Baseline inputs", "Processing mechanisms", "Feedback outputs"]
    },
    {
      question: `Discuss one major challenge or limitation associated with ${cleanTitle} in modern applications.`,
      answer: `A significant limitation of ${cleanTitle} is its susceptibility to external noise or variable fluctuation. In uncontrolled settings, secondary factors can distort results or reduce execution efficiency, requiring advanced calibration and robust control protocols.`,
      concepts: ["External noise susceptibility", "Uncontrolled settings distortion", "Calibration protocols"]
    },
    {
      question: `How does the study of ${cleanTitle} impact real-world industries or academic research?`,
      answer: `By establishing formal models, ${cleanTitle} enables industries to automate complex pipelines, reduce operating overheads, and improve quality control. In research, it provides a predictive framework that guides the development of next-generation technologies and theories.`,
      concepts: ["Pipeline automation", "Overhead reduction", "Predictive framework"]
    },
    {
      question: `Explain how ${cleanTitle} adapts to changing environmental or systemic conditions.`,
      answer: `${cleanTitle} adapts through feedback loops and dynamic parameter adjustment. When a deviation from the setpoint is detected, the system modulates active variables to restore equilibrium or adjust output rates to match the new constraints.`,
      concepts: ["Feedback loops", "Dynamic parameter adjustment", "Equilibrium restoration"]
    }
  ];

  return {
    topic: cleanTitle,
    notes,
    mcqs,
    shortQuestions
  };
}

// ==========================================
// Initialization & Event Listeners
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Load saved library from LocalStorage
  loadLibraryFromStorage();
  updateStats();

  // Initialize Lucide Icons
  lucide.createIcons();

  // DOM Elements
  const btnNavHome = document.getElementById('btn-nav-home');
  const viewDashboard = document.getElementById('view-dashboard');
  const viewLoading = document.getElementById('view-loading');
  const viewResults = document.getElementById('view-results');
  const studyForm = document.getElementById('study-generator-form');
  const topicInput = document.getElementById('topic-input');
  
  // Navigation: Go Home
  btnNavHome.addEventListener('click', () => {
    switchView(viewDashboard, 'Dashboard');
    btnNavHome.classList.add('active');
    // Clear active states in saved list
    document.querySelectorAll('.saved-topic-item').forEach(el => el.classList.remove('active'));
  });

  // Form submission: Generate Topic
  studyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const topic = topicInput.value;
    if (topic) {
      triggerGeneration(topic);
    }
  });

  // Suggestion click handler
  document.querySelectorAll('.subject-card').forEach(card => {
    card.addEventListener('click', () => {
      const topic = card.getAttribute('data-topic');
      triggerGeneration(topic);
    });
  });

  // Tab switching handler
  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Result Actions
  document.getElementById('btn-save-study').addEventListener('click', saveCurrentStudy);
  document.getElementById('btn-copy-all').addEventListener('click', copyAllToClipboard);
  document.getElementById('btn-export-pdf').addEventListener('click', exportToPDF);
  document.getElementById('btn-review-notes-tab').addEventListener('click', () => switchTab('tab-notes'));

  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  // Quiz Navigation
  document.getElementById('btn-start-quiz').addEventListener('click', startQuiz);
  document.getElementById('btn-quiz-prev').addEventListener('click', prevQuizQuestion);
  document.getElementById('btn-quiz-next').addEventListener('click', nextQuizQuestion);
  document.getElementById('btn-retry-quiz').addEventListener('click', startQuiz);
});

// Switch Views
function switchView(targetView, breadcrumbText) {
  document.querySelectorAll('.content-view').forEach(view => {
    view.classList.remove('active');
  });
  targetView.classList.add('active');
  document.getElementById('breadcrumb-current').textContent = breadcrumbText;
  
  // Reset navigation button active status
  if (targetView !== document.getElementById('view-dashboard')) {
    document.getElementById('btn-nav-home').classList.remove('active');
  }
}

// Switch Tabs in Results
function switchTab(tabId) {
  // Update Buttons
  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    }
  });

  // Update Panes
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.remove('active');
    if (pane.getAttribute('id') === tabId) {
      pane.classList.add('active');
    }
  });
  
  state.activeTab = tabId;
}

// ==========================================
// AI Generation Simulator
// ==========================================
function triggerGeneration(topic) {
  // Show Loading View
  document.getElementById('generating-topic-display').textContent = topic;
  const viewLoading = document.getElementById('view-loading');
  switchView(viewLoading, 'Synthesizing...');
  
  // Reset Loading elements
  const progressFill = document.getElementById('generation-progress-bar');
  progressFill.style.width = '0%';
  
  const phases = ['phase-1', 'phase-2', 'phase-3', 'phase-4'];
  phases.forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('active', 'done');
  });

  // Fetch or generate data object
  const dbKey = topic.toLowerCase().trim();
  let studyData;
  if (PRE_COMPILED_DB[dbKey]) {
    studyData = PRE_COMPILED_DB[dbKey];
  } else {
    studyData = generateCustomStudy(topic);
  }
  
  state.currentStudy = studyData;

  // Run Simulation Steps
  let currentStep = 0;
  const totalSteps = 4;
  
  const interval = setInterval(() => {
    if (currentStep > 0) {
      document.getElementById(phases[currentStep - 1]).classList.add('done');
      document.getElementById(phases[currentStep - 1]).classList.remove('active');
    }
    
    if (currentStep < totalSteps) {
      const activePhase = document.getElementById(phases[currentStep]);
      activePhase.classList.add('active');
      currentStep++;
      progressFill.style.width = `${(currentStep / totalSteps) * 100}%`;
    } else {
      clearInterval(interval);
      // Completed, load the results view!
      setTimeout(() => {
        loadStudyResults();
      }, 500);
    }
  }, 900);
}

// ==========================================
// Populate Results View
// ==========================================
function loadStudyResults() {
  const data = state.currentStudy;
  const viewResults = document.getElementById('view-results');
  
  // Set header values
  document.getElementById('results-topic-title').textContent = data.topic;
  
  // Determine if it is already saved
  updateSaveButtonState();

  // 1. Populate Study Notes Tab
  populateStudyNotes(data.notes);
  
  // 2. Reset and Setup MCQ Tab
  resetQuizState();
  
  // 3. Populate Short Q&A
  populateShortQuestions(data.shortQuestions);

  // Switch to results view
  switchView(viewResults, `Study Guide: ${data.topic}`);
  switchTab('tab-notes'); // Default tab

  // Re-generate Lucide Icons dynamically loaded
  lucide.createIcons();
}

function updateSaveButtonState() {
  const saveIcon = document.getElementById('save-icon');
  const saveText = document.getElementById('save-text');
  const key = state.currentStudy.topic.toLowerCase().trim();

  if (state.savedStudies[key]) {
    saveIcon.setAttribute('data-lucide', 'check');
    saveText.textContent = 'Saved in Library';
    document.getElementById('btn-save-study').classList.add('saved-active');
  } else {
    saveIcon.setAttribute('data-lucide', 'bookmark');
    saveText.textContent = 'Save to Library';
    document.getElementById('btn-save-study').classList.remove('saved-active');
  }
  lucide.createIcons();
}

// Populate Study Notes
function populateStudyNotes(notes) {
  const tocList = document.getElementById('notes-toc-list');
  const notesBody = document.getElementById('notes-markdown-body');
  
  tocList.innerHTML = '';
  notesBody.innerHTML = '';
  
  notes.forEach((section, index) => {
    // Add to TOC
    const li = document.createElement('li');
    li.className = `toc-item ${index === 0 ? 'active' : ''}`;
    li.innerHTML = `<a href="#${section.id}">${section.title.split('. ')[1] || section.title}</a>`;
    tocList.appendChild(li);

    // Click behavior for smooth scrolling inside notes-body scroll context
    li.querySelector('a').addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.toc-item').forEach(item => item.classList.remove('active'));
      li.classList.add('active');
      
      const targetEl = document.getElementById(section.id);
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Add to Notes Content Body
    const secEl = document.createElement('section');
    secEl.id = section.id;
    secEl.innerHTML = `
      <h2>${section.title}</h2>
      <div class="section-text-content">
        ${section.content}
      </div>
    `;
    notesBody.appendChild(secEl);
  });
}

// Populate Short Questions Tab
function populateShortQuestions(questions) {
  const container = document.getElementById('qa-items-container');
  container.innerHTML = '';
  
  questions.forEach((q, idx) => {
    const card = document.createElement('div');
    card.className = 'qa-card';
    card.innerHTML = `
      <div class="qa-header">
        <span class="qa-number">Question ${idx + 1}</span>
      </div>
      <h3>${q.question}</h3>
      <textarea class="student-answer-input" placeholder="Type your response here to test your retention..."></textarea>
      
      <div class="qa-actions">
        <button class="btn-toggle-answer">
          <i data-lucide="chevron-down"></i>
          <span>Compare Answer</span>
        </button>
      </div>

      <div class="qa-answer-reveal">
        <div class="reveal-inner">
          <h4>Ideal Reference Answer:</h4>
          <p>${q.answer}</p>
          <div class="rating-section">
            <span class="rating-prompt">Compare and self-rate your response:</span>
            <div class="rating-stars" data-question="${idx}">
              <button class="star-btn" data-star="1"><i data-lucide="star"></i></button>
              <button class="star-btn" data-star="2"><i data-lucide="star"></i></button>
              <button class="star-btn" data-star="3"><i data-lucide="star"></i></button>
              <button class="star-btn" data-star="4"><i data-lucide="star"></i></button>
              <button class="star-btn" data-star="5"><i data-lucide="star"></i></button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    // Toggle answer reveal
    const toggleBtn = card.querySelector('.btn-toggle-answer');
    const revealBox = card.querySelector('.qa-answer-reveal');
    
    toggleBtn.addEventListener('click', () => {
      const isVisible = revealBox.classList.toggle('visible');
      toggleBtn.classList.toggle('active');
      toggleBtn.querySelector('span').textContent = isVisible ? 'Hide Answer' : 'Compare Answer';
    });

    // Rating star clicks
    const stars = card.querySelectorAll('.star-btn');
    stars.forEach(star => {
      star.addEventListener('click', () => {
        const ratingValue = parseInt(star.getAttribute('data-star'));
        stars.forEach((s, sIdx) => {
          if (sIdx < ratingValue) {
            s.classList.add('active');
            s.querySelector('i').setAttribute('data-lucide', 'star');
          } else {
            s.classList.remove('active');
            s.querySelector('i').setAttribute('data-lucide', 'star');
          }
        });
        lucide.createIcons();
      });
    });

    container.appendChild(card);
  });
}

// ==========================================
// MCQ Quiz Engine
// ==========================================
function resetQuizState() {
  state.quiz.active = false;
  state.quiz.currentIndex = 0;
  state.quiz.answers = Array(5).fill(null);
  state.quiz.score = 0;
  state.quiz.isCompleted = false;

  document.getElementById('quiz-intro').classList.remove('hidden');
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
}

function startQuiz() {
  state.quiz.active = true;
  state.quiz.currentIndex = 0;
  state.quiz.answers = Array(5).fill(null);
  state.quiz.score = 0;
  state.quiz.isCompleted = false;

  document.getElementById('quiz-intro').classList.add('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  
  loadQuizQuestion();
}

function loadQuizQuestion() {
  const currentIdx = state.quiz.currentIndex;
  const questionData = state.currentStudy.mcqs[currentIdx];
  
  // Progress Header
  document.getElementById('current-question-idx').textContent = currentIdx + 1;
  const progressPercent = ((currentIdx + 1) / 5) * 100;
  document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;

  // Question Title
  document.getElementById('quiz-question-text').textContent = questionData.question;
  
  // Options
  const container = document.getElementById('quiz-options-container');
  container.innerHTML = '';

  // Nav buttons state
  document.getElementById('btn-quiz-prev').disabled = currentIdx === 0;
  const nextBtn = document.getElementById('btn-quiz-next');
  nextBtn.querySelector('span').textContent = currentIdx === 4 ? "Finish Quiz" : "Next Question";

  // Check if already answered this question
  const savedAnswer = state.quiz.answers[currentIdx];
  const isAnswered = savedAnswer !== null;

  questionData.options.forEach((optText, optIdx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `
      <span>${optText}</span>
      <div class="option-badge"><i data-lucide="check"></i></div>
    `;

    // Highlight selected states
    if (isAnswered) {
      btn.disabled = true;
      if (optIdx === questionData.answer) {
        btn.classList.add('correct');
        btn.querySelector('i').setAttribute('data-lucide', 'check');
      } else if (optIdx === savedAnswer) {
        btn.classList.add('incorrect');
        btn.querySelector('i').setAttribute('data-lucide', 'x');
      }
    } else {
      btn.addEventListener('click', () => selectQuizOption(optIdx));
    }

    container.appendChild(btn);
  });

  // Feedback Box
  const feedbackBox = document.getElementById('quiz-feedback');
  if (isAnswered) {
    feedbackBox.classList.remove('hidden');
    const isCorrect = savedAnswer === questionData.answer;
    
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackIcon = document.getElementById('feedback-icon');
    
    feedbackBox.querySelector('.feedback-heading').className = `feedback-heading ${isCorrect ? 'correct-heading' : 'incorrect-heading'}`;
    feedbackTitle.textContent = isCorrect ? "Correct Choice!" : "Incorrect Choice";
    feedbackIcon.setAttribute('data-lucide', isCorrect ? "check-circle" : "alert-circle");
    
    document.getElementById('feedback-explanation').textContent = questionData.explanation;
  } else {
    feedbackBox.classList.add('hidden');
  }

  lucide.createIcons();
}

function selectQuizOption(optIdx) {
  const currentIdx = state.quiz.currentIndex;
  const questionData = state.currentStudy.mcqs[currentIdx];
  
  // Save response
  state.quiz.answers[currentIdx] = optIdx;
  
  // Calculate score if correct
  if (optIdx === questionData.answer) {
    state.quiz.score++;
  }

  // Reload view to reveal answers
  loadQuizQuestion();
}

function prevQuizQuestion() {
  if (state.quiz.currentIndex > 0) {
    state.quiz.currentIndex--;
    loadQuizQuestion();
  }
}

function nextQuizQuestion() {
  if (state.quiz.currentIndex < 4) {
    state.quiz.currentIndex++;
    loadQuizQuestion();
  } else {
    // Completed the quiz! Show Results
    completeQuiz();
  }
}

function completeQuiz() {
  state.quiz.active = false;
  state.quiz.isCompleted = true;

  document.getElementById('quiz-active').classList.add('hidden');
  const resultsCard = document.getElementById('quiz-results');
  resultsCard.classList.remove('hidden');

  // Increment LocalStorage stats taken
  const prevCount = parseInt(localStorage.getItem('quizzes_taken') || '0');
  localStorage.setItem('quizzes_taken', (prevCount + 1).toString());
  updateStats();

  // Score display
  const scoreRatioText = `${state.quiz.score} / 5 Correct`;
  const scorePercent = Math.round((state.quiz.score / 5) * 100);
  
  document.getElementById('quiz-score-ratio').textContent = scoreRatioText;
  document.getElementById('quiz-score-percent').textContent = `${scorePercent}%`;
  
  // Score circle radial animation
  const circle = document.getElementById('score-radial-fill');
  const circumference = 2 * Math.PI * 45; // 282.7
  const offset = circumference - (scorePercent / 100) * circumference;
  circle.style.strokeDashoffset = offset;

  // Performance title/description
  const perfTitle = document.getElementById('quiz-performance-title');
  const perfDesc = document.getElementById('quiz-performance-desc');

  if (state.quiz.score === 5) {
    perfTitle.textContent = "Perfect Score! 🎉";
    perfDesc.textContent = "Exceptional understanding! You've completely mastered this section. Try generating study guides for related fields next!";
  } else if (state.quiz.score >= 3) {
    perfTitle.textContent = "Great job! 👍";
    perfDesc.textContent = "Good understanding of the core concepts. Review the explanations for questions you missed to lock in a perfect score.";
  } else {
    perfTitle.textContent = "Keep practicing! 📚";
    perfDesc.textContent = "Some concepts were tricky. Spend a few minutes reading the study notes again, then retry the quiz to improve your score.";
  }
}

// ==========================================
// Storage and Library Logic
// ==========================================
function loadLibraryFromStorage() {
  const libraryStr = localStorage.getItem('study_library');
  if (libraryStr) {
    try {
      state.savedStudies = JSON.parse(libraryStr);
    } catch (e) {
      state.savedStudies = {};
    }
  }
  populateSavedSidebar();
}

function populateSavedSidebar() {
  const listContainer = document.getElementById('saved-topics-list');
  listContainer.innerHTML = '';
  
  const keys = Object.keys(state.savedStudies);
  
  if (keys.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-library">
        <i data-lucide="bookmark" class="empty-icon"></i>
        <p>No saved studies yet</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  keys.forEach(key => {
    const item = state.savedStudies[key];
    const itemEl = document.createElement('div');
    itemEl.className = 'saved-topic-item';
    if (state.currentStudy && state.currentStudy.topic.toLowerCase().trim() === key) {
      itemEl.classList.add('active');
    }

    itemEl.innerHTML = `
      <span>${item.topic}</span>
      <button class="delete-saved-btn" aria-label="Delete saved guide"><i data-lucide="trash-2"></i></button>
    `;

    // Click item: Load study guide directly
    itemEl.addEventListener('click', (e) => {
      // Don't trigger if clicking delete button
      if (e.target.closest('.delete-saved-btn')) return;
      
      state.currentStudy = item;
      loadStudyResults();
      
      // Update sidebar active highlights
      document.querySelectorAll('.saved-topic-item').forEach(el => el.classList.remove('active'));
      itemEl.classList.add('active');
    });

    // Delete behavior
    itemEl.querySelector('.delete-saved-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteStudyFromLibrary(key);
    });

    listContainer.appendChild(itemEl);
  });
  
  lucide.createIcons();
}

function saveCurrentStudy() {
  if (!state.currentStudy) return;
  const key = state.currentStudy.topic.toLowerCase().trim();

  if (state.savedStudies[key]) {
    // Unsave it
    deleteStudyFromLibrary(key);
  } else {
    // Save it
    state.savedStudies[key] = state.currentStudy;
    localStorage.setItem('study_library', JSON.stringify(state.savedStudies));
    
    populateSavedSidebar();
    updateSaveButtonState();
    updateStats();
  }
}

function deleteStudyFromLibrary(key) {
  delete state.savedStudies[key];
  localStorage.setItem('study_library', JSON.stringify(state.savedStudies));
  
  populateSavedSidebar();
  updateStats();

  if (state.currentStudy && state.currentStudy.topic.toLowerCase().trim() === key) {
    updateSaveButtonState();
  }
}

function updateStats() {
  const topicsCount = Object.keys(state.savedStudies).length;
  const quizzesCount = localStorage.getItem('quizzes_taken') || '0';

  document.getElementById('stats-topics').textContent = topicsCount;
  document.getElementById('stats-quizzes').textContent = quizzesCount;
}

// ==========================================
// Theme Logic
// ==========================================
function toggleTheme() {
  const body = document.body;
  if (body.classList.contains('dark-theme')) {
    body.className = 'light-theme';
    localStorage.setItem('app_theme', 'light');
  } else {
    body.className = 'dark-theme';
    localStorage.setItem('app_theme', 'dark');
  }
}

// Load Theme preferences on load
(function() {
  const theme = localStorage.getItem('app_theme') || 'dark';
  document.body.className = `${theme}-theme`;
})();

// ==========================================
// Export Utilities
// ==========================================
function copyAllToClipboard() {
  if (!state.currentStudy) return;
  
  const data = state.currentStudy;
  let text = `STUDY GUIDE: ${data.topic}\n========================================\n\n`;
  
  // Add notes
  text += `STUDY NOTES\n----------------------------------------\n\n`;
  data.notes.forEach(sec => {
    // Strip HTML tags for clean text
    const cleanContent = sec.content
      .replace(/<p>/g, '')
      .replace(/<\/p>/g, '\n\n')
      .replace(/<ul>/g, '')
      .replace(/<\/ul>/g, '\n')
      .replace(/<li>/g, '• ')
      .replace(/<\/li>/g, '\n')
      .replace(/<strong>/g, '')
      .replace(/<\/strong>/g, '')
      .replace(/<em>/g, '')
      .replace(/<\/em>/g, '')
      .replace(/<code>/g, '`')
      .replace(/<\/code>/g, '`')
      .replace(/<div class="code-math">/g, '\n[Code/Formula]:\n')
      .replace(/<\/div>/g, '\n\n')
      .replace(/<div class="takeaway-box">/g, '\n[Key Takeaway]:\n')
      .replace(/<h4>[^]*?<\/h4>/g, '') // remove header in takeaway
      .replace(/<br>/g, '\n');

    text += `${sec.title}\n\n${cleanContent.trim()}\n\n`;
  });

  // Add MCQs
  text += `PRACTICE MULTIPLE CHOICE QUESTIONS\n----------------------------------------\n\n`;
  data.mcqs.forEach((q, idx) => {
    text += `Q${idx + 1}: ${q.question}\n`;
    q.options.forEach((opt, oIdx) => {
      text += `  [${String.fromCharCode(65 + oIdx)}] ${opt}\n`;
    });
    text += `Correct Answer: [${String.fromCharCode(65 + q.answer)}]\n`;
    text += `Explanation: ${q.explanation}\n\n`;
  });

  // Add Short Answer Questions
  text += `PRACTICE SHORT ANSWER QUESTIONS\n----------------------------------------\n\n`;
  data.shortQuestions.forEach((q, idx) => {
    text += `Q${idx + 1}: ${q.question}\n`;
    text += `Model Answer: ${q.answer}\n\n`;
  });

  navigator.clipboard.writeText(text).then(() => {
    // Success State animation
    const btn = document.getElementById('btn-copy-all');
    const originalText = btn.innerHTML;
    btn.innerHTML = `<i data-lucide="check"></i><span>Copied!</span>`;
    lucide.createIcons();
    btn.classList.add('active');
    
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.classList.remove('active');
      lucide.createIcons();
    }, 2000);
  }).catch(err => {
    console.error("Could not copy text: ", err);
  });
}

function exportToPDF() {
  if (!state.currentStudy) return;
  
  const data = state.currentStudy;
  
  // We'll create a clean, print-friendly window that calls window.print() automatically
  const printWindow = window.open('', '_blank');
  
  // Format HTML content for printing
  let html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Print Study Guide: ${data.topic}</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          padding: 40px;
          max-width: 800px;
          margin: 0 auto;
        }
        h1 {
          font-size: 28px;
          color: #1e293b;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 15px;
          margin-bottom: 30px;
        }
        h2 {
          font-size: 20px;
          color: #4f46e5;
          margin-top: 40px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 8px;
          page-break-after: avoid;
        }
        h3 {
          font-size: 16px;
          color: #1e293b;
          margin-top: 25px;
          page-break-after: avoid;
        }
        p, li {
          font-size: 14px;
          color: #475569;
        }
        ul {
          margin-bottom: 20px;
        }
        li {
          margin-bottom: 8px;
        }
        .code-math {
          background-color: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 12px;
          font-family: monospace;
          font-size: 13px;
          white-space: pre-wrap;
          margin: 15px 0;
        }
        .takeaway-box {
          background-color: #f8fafc;
          border-left: 4px solid #8b5cf6;
          border-top: 1px solid #e2e8f0;
          border-right: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 15px;
          margin: 20px 0;
          page-break-inside: avoid;
        }
        .takeaway-box h4 {
          margin: 0 0 8px 0;
          color: #8b5cf6;
        }
        .quiz-item, .qa-item {
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 20px;
          margin-bottom: 20px;
          page-break-inside: avoid;
        }
        .correct-ans {
          color: #16a34a;
          font-weight: bold;
          font-size: 13px;
        }
        .explanation {
          font-size: 13px;
          font-style: italic;
          color: #64748b;
        }
        .section-break {
          page-break-before: always;
        }
      </style>
    </head>
    <body>
      <h1>Study Companion Guide: ${data.topic}</h1>
      
      <h2>Study Notes</h2>
  `;

  // Render Notes
  data.notes.forEach(sec => {
    html += `
      <h3>${sec.title}</h3>
      <div>${sec.content}</div>
    `;
  });

  // Render MCQs
  html += `
      <div class="section-break"></div>
      <h2>Practice Multiple Choice Questions</h2>
  `;
  data.mcqs.forEach((q, idx) => {
    let opts = q.options.map((o, oIdx) => `<li>[${String.fromCharCode(65 + oIdx)}] ${o}</li>`).join('');
    html += `
      <div class="quiz-item">
        <h3>Question ${idx + 1}: ${q.question}</h3>
        <ul style="list-style:none; padding-left:10px;">${opts}</ul>
        <p class="correct-ans">Correct Answer: [${String.fromCharCode(65 + q.answer)}]</p>
        <p class="explanation">Explanation: ${q.explanation}</p>
      </div>
    `;
  });

  // Render Short Q&As
  html += `
      <div class="section-break"></div>
      <h2>Constructed Response Practice (Short Q&A)</h2>
  `;
  data.shortQuestions.forEach((q, idx) => {
    html += `
      <div class="qa-item">
        <h3>Question ${idx + 1}: ${q.question}</h3>
        <p><strong>Ideal Model Answer:</strong> ${q.answer}</p>
      </div>
    `;
  });

  html += `
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  // Wait for resources to load, then trigger print
  printWindow.onload = () => {
    printWindow.print();
  };
}
