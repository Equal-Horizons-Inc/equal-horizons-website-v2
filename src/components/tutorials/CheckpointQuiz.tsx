"use client";

import { useState } from "react";

const firstCheckpoint = [
  { prompt: "What does a schematic show?", choices: ["The physical shape of the finished board", "How the components are electrically connected", "The color of the PCB", "The order to solder components"], answer: 1 },
  { prompt: "What does a footprint describe?", choices: ["The component's job in the circuit", "The voltage of the power supply", "The path of a wire in the schematic", "The physical pads and space a component needs on the PCB"], answer: 3 },
  { prompt: "Which editor do you use to draw a circuit diagram?", choices: ["PCB Editor", "Gerber Viewer", "Schematic Editor", "3D Viewer"], answer: 2 },
  { prompt: "In the Schematic Editor, what does the A hotkey do?", choices: ["Add a symbol", "Add a board outline", "Start routing", "Open the 3D viewer"], answer: 0 },
  { prompt: "What does the P hotkey add in the Schematic Editor?", choices: ["A footprint", "A power symbol", "A PCB zone", "A text label"], answer: 1 },
  { prompt: "What does the W hotkey start in the Schematic Editor?", choices: ["A wire", "A footprint search", "A board edge", "A 3D render"], answer: 0 },
  { prompt: "What does ERC check?", choices: ["Whether the schematic has electrical rule issues", "Whether the PCB is the right color", "Whether the board will fit in its case", "Whether the 3D model is realistic"], answer: 0 },
  { prompt: "Why should you check a component's datasheet before choosing its footprint?", choices: ["To make sure the footprint matches the real part's size and pin layout", "To decide what color the board should be", "To find the KiCad keyboard shortcuts", "To avoid drawing a schematic"], answer: 0 },
  { prompt: "What are ratsnest lines?", choices: ["The board's printed text", "Thin guides showing connections that still need routing on the PCB", "The copper zone boundary", "The outline of a component body"], answer: 1 },
  { prompt: "What does pressing F8 in the PCB Editor do in these lessons?", choices: ["Opens the footprint library", "Updates the PCB from the schematic", "Runs DRC", "Fills a copper zone"], answer: 1 },
  { prompt: "What does the X hotkey do in the PCB Editor?", choices: ["Deletes the whole board", "Opens the schematic", "Starts routing a track from a pad", "Adds a power flag"], answer: 2 },
  { prompt: "Which layer is used for the board outline?", choices: ["F.Silkscreen", "F.Cu", "Edge.Cuts", "B.Mask"], answer: 2 },
  { prompt: "What is a copper zone commonly used for in these projects?", choices: ["Showing the schematic title", "Replacing all footprints", "Drawing component values", "Making a ground plane"], answer: 3 },
  { prompt: "After adding or changing a copper zone, which key fills the zones?", choices: ["A", "B", "E", "W"], answer: 1 },
  { prompt: "What does DRC check?", choices: ["The spelling in the schematic", "The sound of a buzzer", "The component's electrical value", "The PCB layout for design rule issues"], answer: 3 },
  { prompt: "What is silkscreen text for?", choices: ["Electrical connections between pads", "Labels or artwork printed on the PCB surface", "A hidden schematic wire", "A copper layer under the board"], answer: 1 },
  { prompt: "What does a resistor do in the LED circuits you've built?", choices: ["Makes the board wireless", "Changes the PCB outline automatically", "Helps limit current through the LED", "Stores the whole circuit's program"], answer: 2 },
  { prompt: "In the Day 1 blinker, what makes the LED keep switching on and off?", choices: ["The footprint rotates itself", "The battery changes polarity every second", "The PCB Editor controls the LED", "The 555 timer circuit repeatedly changes its output"], answer: 3 },
  { prompt: "In the Day 2 night light, what senses changes in room light?", choices: ["The 555 timer", "The photoresistor", "The board outline", "The ground zone"], answer: 1 },
  { prompt: "In the night light, what does the transistor do?", choices: ["Measures the PCB thickness", "Connects the board to Wi-Fi", "Replaces the battery", "Acts like a switch controlled by the sensor circuit"], answer: 3 },
  { prompt: "What is the main job of the push button in the Day 3 toggle circuit?", choices: ["Route the PCB traces", "Generate the board outline", "Provide an input each time you press it", "Set the footprint grid"], answer: 2 },
  { prompt: "Why does the Day 3 circuit debounce the button?", choices: ["The button needs to be physically larger", "The PCB has too many copper layers", "The LED is too bright", "A real button can make several quick contact changes during one press"], answer: 3 },
  { prompt: "In the Day 3 project, what remembers whether the LED should stay on or off?", choices: ["The board outline", "The resistor footprint", "The counter chip", "The battery connector"], answer: 2 },
  { prompt: "What does a net label do in a schematic?", choices: ["Adds text to the PCB silkscreen", "Assigns a footprint to a symbol", "Draws the Edge.Cuts outline", "Connects points that have the same label"], answer: 3 },
  { prompt: "In the Day 4 doorbell, what makes the sound?", choices: ["A copper zone", "A passive piezo transducer", "A photoresistor", "A mounting hole"], answer: 1 },
  { prompt: "What makes the Day 4 piezo produce a tone?", choices: ["A steady ground connection prints a label", "The PCB outline pushes air", "A repeating electrical signal makes it vibrate", "The footprint changes its value"], answer: 2 },
  { prompt: "Why is the Day 4 doorbell powered from a regulated 5 V supply?", choices: ["KiCad only supports 5 V boards", "A 9 V battery cannot connect to a PCB", "The piezo needs a copper zone instead of power", "That is the supply chosen for this circuit and its components"], answer: 3 },
  { prompt: "What should you do if ERC or DRC reports an issue?", choices: ["Ignore every message automatically", "Read the message, locate the item, and check whether it needs fixing", "Delete all the components", "Start a new project right away"], answer: 1 },
  { prompt: "Why do you arrange footprints before routing the PCB?", choices: ["KiCad will not let you save otherwise", "It changes the schematic's component values", "A sensible placement can make connections shorter and routing easier", "It creates the Gerber files automatically"], answer: 2 },
  { prompt: "What is a Gerber file used for?", choices: ["Editing the circuit's logic", "Adding symbols to the schematic", "Changing a component's resistance", "Sharing the PCB manufacturing layers with a board fabricator"], answer: 3 },
];

const secondCheckpoint = [
  { prompt: "Which role does the Christmas tree play on its USB-C connection?", choices: ["Power source", "Power sink", "USB hub", "Host computer"], answer: 1 },
  { prompt: "How did we wire the tree's CC pins?", choices: ["Tie both directly to ground", "Join them to VBUS", "Use one shared resistor", "Give each a separate 5.1 kΩ pull-down"], answer: 3 },
  { prompt: "Which USB-C net feeds the tree's LED branches?", choices: ["VBUS", "CC1", "D+", "CC2"], answer: 0 },
  { prompt: "Why give each parallel LED its own resistor?", choices: ["To raise the USB voltage", "To set the board shape", "To limit each branch's current independently", "To select plug orientation"], answer: 2 },
  { prompt: "A 470 Ω resistor drops 3 V. About how much current flows through it?", choices: ["1.6 mA", "6.4 mA", "14 mA", "64 mA"], answer: 1 },
  { prompt: "Which layer defines the Christmas tree's physical outline?", choices: ["F.Mask", "F.Cu", "F.Fab", "Edge.Cuts"], answer: 3 },
  { prompt: "One tree LED fails open. What happens to the other parallel branches with a steady 5 V supply?", choices: ["They keep working", "They all go dark", "Their polarity flips", "They all receive twice the current"], answer: 0 },
  { prompt: "What does the Day 7 speed knob primarily change?", choices: ["Motor winding resistance", "Supply polarity", "PWM duty cycle", "MOSFET pin order"], answer: 2 },
  { prompt: "A motor is driven for 3 ms in every 12 ms cycle. What is the duty cycle?", choices: ["4%", "25%", "40%", "75%"], answer: 1 },
  { prompt: "What switches the motor current on Day 7?", choices: ["The timing capacitor", "The potentiometer wiper", "The 555 reset pin", "The power MOSFET"], answer: 3 },
  { prompt: "What does the flyback diode provide at switch-off?", choices: ["A path for winding current to keep flowing", "A second PWM output", "A constant gate voltage", "A way to reverse the motor"], answer: 0 },
  { prompt: "Where does the flyback diode's cathode connect on the Day 7 board?", choices: ["MOSFET gate", "Ground", "Positive motor supply", "Timer threshold input"], answer: 2 },
  { prompt: "Why use two steering diodes around the Day 7 potentiometer?", choices: ["To double the supply", "To steer charging and discharging through different paths", "To rectify mains AC", "To protect the connector from vibration"], answer: 1 },
  { prompt: "Which path needs the most attention when sizing motor-current traces?", choices: ["The potentiometer wiper", "The timer reset input", "The timing capacitor lead", "The supply, motor, MOSFET and return loop"], answer: 3 },
  { prompt: "Which current should you check before choosing a driver for a motor that might jam?", choices: ["LED current", "Timer supply current", "Motor stall current", "Average unloaded current only"], answer: 2 },
  { prompt: "How does the Day 8 H-bridge reverse a brushed DC motor?", choices: ["It reverses the voltage across the motor", "It swaps the logic supply pins", "It increases the PWM frequency", "It changes the winding resistance"], answer: 0 },
  { prompt: "Which L293D supply pin connects to VMOT?", choices: ["Pin 1", "Pin 8", "Pin 9", "Pin 16"], answer: 1 },
  { prompt: "What does VCC1 power on the L293D?", choices: ["The motor windings directly", "The servo header", "The speed potentiometer", "The driver's logic"], answer: 3 },
  { prompt: "With EN high, which input pair drives the motor opposite to IN1 high and IN2 low?", choices: ["Both high", "Both low", "IN1 low and IN2 high", "IN1 high and IN2 low"], answer: 2 },
  { prompt: "What happens to the two L293D outputs when EN goes low?", choices: ["They enter a high-impedance state", "Both drive high", "Both drive low", "They swap voltages"], answer: 0 },
  { prompt: "With EN high and both inputs low, what does the bridge do?", choices: ["Drives forward", "Drives both outputs low for braking", "Drives in reverse", "Disconnects both outputs"], answer: 1 },
  { prompt: "How do we enable the Day 8 bridge continuously using J3?", choices: ["Short EN to ground", "Short the motor terminals", "Link +5 V and EN on pins 1 and 2", "Link +5 V and GND"], answer: 2 },
  { prompt: "Why connect an external PWM generator's ground to J3 ground?", choices: ["To set the PWM frequency", "To reverse the bridge", "To raise VMOT", "To give EN a shared voltage reference"], answer: 3 },
  { prompt: "What tells the Day 9 positional servo where to move?", choices: ["The duration of each high pulse", "The wire length", "The peak supply current", "The timing capacitor's polarity"], answer: 0 },
  { prompt: "What frequency corresponds to a 20 ms period?", choices: ["20 Hz", "50 Hz", "100 Hz", "500 Hz"], answer: 1 },
  { prompt: "Which pulse is a typical starting point for finding servo center?", choices: ["0.15 ms", "15 ms", "1.5 ms", "20 ms"], answer: 2 },
  { prompt: "A pulse stays high for 1.5 ms every 20 ms. What is its duty cycle?", choices: ["1.5%", "3%", "15%", "7.5%"], answer: 3 },
  { prompt: "What should you measure at the Day 9 test pin before attaching the servo?", choices: ["Pulse width and repetition period", "Motor stall current", "USB cable resistance", "PCB thickness"], answer: 0 },
  { prompt: "Why keep the servo's power and ground tracks wide and short?", choices: ["To stretch each pulse", "To reduce voltage drops during current surges", "To increase the timer frequency", "To set the servo angle"], answer: 1 },
  { prompt: "A servo strains at the end of its travel. What should you do first?", choices: ["Increase the pulse range", "Raise the supply voltage", "Switch off and narrow the travel range before retesting", "Fit a longer arm"], answer: 2 },
];

const letters = ["A", "B", "C", "D"];

export default function CheckpointQuiz({ day = 5 }: { day?: 5 | 10 }) {
  const questions = day === 10 ? secondCheckpoint : firstCheckpoint;
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const finished = questionIndex === questions.length;
  const question = questions[questionIndex];

  function chooseAnswer(choiceIndex: number) {
    if (selected !== null) return;
    setSelected(choiceIndex);
    if (choiceIndex === question.answer) setScore((current) => current + 1);
  }

  function nextQuestion() {
    setQuestionIndex((current) => current + 1);
    setSelected(null);
  }

  function restartQuiz() {
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
  }

  return (
    <section className="checkpoint-quiz" aria-label="30-question KiCad checkpoint quiz">
      {!finished ? (
        <>
          <div className="checkpoint-quiz__topline">
            <p>Question {questionIndex + 1} of {questions.length}</p>
            <p>{score} correct so far</p>
          </div>
          <div
            className="checkpoint-quiz__progress"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={questions.length}
            aria-valuenow={questionIndex + 1}
          >
            <span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
          </div>
          <h3 className="checkpoint-quiz__question">{questionIndex + 1}. {question.prompt}</h3>
          <div className="checkpoint-quiz__choices">
            {question.choices.map((choice, choiceIndex) => {
              const isSelected = selected === choiceIndex;
              const isCorrect = choiceIndex === question.answer;
              const stateClass = selected === null ? "" : isCorrect ? " is-correct" : isSelected ? " is-incorrect" : "";
              return (
                <button
                  className={`checkpoint-quiz__choice${stateClass}`}
                  type="button"
                  key={choice}
                  onClick={() => chooseAnswer(choiceIndex)}
                  disabled={selected !== null}
                  aria-pressed={isSelected}
                >
                  <span className="checkpoint-quiz__letter">{letters[choiceIndex]}</span>
                  <span>{choice}</span>
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className={`checkpoint-quiz__feedback${selected === question.answer ? " is-correct" : " is-incorrect"}`} role="status" aria-live="polite">
              {selected === question.answer
                ? "Correct! Nice work."
                : <>Not quite. The correct answer is <strong>{letters[question.answer]}: {question.choices[question.answer]}</strong></>}
            </div>
          )}
          {selected !== null && (
            <button className="checkpoint-quiz__next" type="button" onClick={nextQuestion}>
              {questionIndex === questions.length - 1 ? "See my score" : "Next question"}
            </button>
          )}
        </>
      ) : (
        <div className="checkpoint-quiz__result" role="status" aria-live="polite">
          <p className="checkpoint-quiz__result-kicker">Checkpoint complete</p>
          <h3>You got {score} out of {questions.length} correct.</h3>
          <p>{score === questions.length ? "Perfect score. Your KiCad basics are looking solid!" : "Nice work. Review any topics you missed, then give it another go if you like."}</p>
          <button className="checkpoint-quiz__next" type="button" onClick={restartQuiz}>Try again</button>
        </div>
      )}
    </section>
  );
}
