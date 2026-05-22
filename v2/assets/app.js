(function () {
  const answers = window.MAGIC_8BALL_ANSWERS || [];

  const body = document.body;
  const ball = document.getElementById('ball');
  const ballInner = document.getElementById('ballInner');
  const answerText = document.getElementById('answerText');
  const askBtn = document.getElementById('askBtn');
  const questionInput = document.getElementById('questionInput');

  const STATE = { MAIN: 'main', LOADING: 'loading', RESULT: 'result' };

  function setState(next) {
    body.dataset.state = next;
    if (next === STATE.MAIN) {
      askBtn.textContent = '질문하기';
    } else if (next === STATE.RESULT) {
      askBtn.textContent = '다시 질문하기';
    }
  }

  function ask() {
    if (body.dataset.state === STATE.LOADING) return;

    setState(STATE.LOADING);
    answerText.classList.remove('visible');

    ball.addEventListener('animationend', function onEnd(e) {
      if (e.animationName !== 'shake') return;
      ball.removeEventListener('animationend', onEnd);

      const pick = answers[Math.floor(Math.random() * answers.length)];
      answerText.textContent = pick;
      setState(STATE.RESULT);

      ballInner.classList.remove('pulse');
      void ballInner.offsetWidth;
      ballInner.classList.add('pulse');
    });
  }

  function reset() {
    setState(STATE.MAIN);
    answerText.textContent = '';
  }

  function onPrimaryAction() {
    if (body.dataset.state === STATE.RESULT) {
      reset();
    } else if (body.dataset.state === STATE.MAIN) {
      ask();
    }
  }

  askBtn.addEventListener('click', onPrimaryAction);
  ball.addEventListener('click', onPrimaryAction);

  questionInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && body.dataset.state === STATE.MAIN) {
      e.preventDefault();
      ask();
    }
  });

  setState(STATE.MAIN);
})();
