// Initialize jsPsych
const jsPsych = initJsPsych({
  on_finish: function () {
    jsPsych.data.displayData();
  }
});

// Consent
const consent = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2>Consent</h2>
    <p>You will complete a short reaction-time task.</p>
    <p>Your responses are anonymous.</p>
  `,
  choices: ["I consent"]
};

// Instructions
const instructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <p>Press the <strong>F</strong> key when you see a circle.</p>
    <p>Respond as quickly as possible.</p>
  `,
  choices: ["Start"]
};

// Trial
const trial = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "<div style='font-size:60px'>●</div>",
  choices: ["f"],
  data: { task: "reaction_time" }
};

// Timeline
const timeline = [];
timeline.push(consent);
timeline.push(instructions);

for (let i = 0; i < 20; i++) {
  timeline.push(trial);
}

// Run experiment
jsPsych.run(timeline);
