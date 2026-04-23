/* =============================================================
   paper-to-course — main.js
   Copied verbatim into every course directory. Never regenerated.
   Auto-initializes every interactive element by scanning the DOM
   for class names + data-* attributes defined in interactive-elements.md.
   ============================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     Utilities
     --------------------------------------------------------- */

  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function $(sel, root) { return (root || document).querySelector(sel); }

  function parseJSONAttr(el, attr) {
    var raw = el.getAttribute(attr);
    if (!raw) return null;
    try { return JSON.parse(raw); }
    catch (e) {
      console.warn('[paper-to-course] JSON parse failed for ' + attr + ' on', el, e);
      return null;
    }
  }

  function decodeHTML(str) {
    if (!str) return '';
    var d = document.createElement('textarea');
    d.innerHTML = str;
    return d.value;
  }

  /* ---------------------------------------------------------
     Scroll reveal + stagger
     --------------------------------------------------------- */

  function initScrollReveal() {
    // Stagger children index
    $$('.stagger-children').forEach(function (parent) {
      Array.from(parent.children).forEach(function (child, i) {
        if (child.classList.contains('animate-in')) {
          child.style.setProperty('--stagger-index', i);
        }
      });
    });

    if (!('IntersectionObserver' in window)) {
      $$('.animate-in').forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    $$('.animate-in').forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------
     Nav dots + progress bar + keyboard nav
     --------------------------------------------------------- */

  function initNav() {
    var progressBar = $('.progress-bar');
    var dots = $$('.nav-dot');
    var modules = $$('.module');

    function updateProgress() {
      if (progressBar) {
        var scrollTop = window.scrollY;
        var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        progressBar.style.width = pct + '%';
      }

      // Update dot states
      var scrollY = window.scrollY + window.innerHeight * 0.35;
      var currentIdx = 0;
      modules.forEach(function (m, i) {
        var rect = m.getBoundingClientRect();
        var top = rect.top + window.scrollY;
        if (scrollY >= top) currentIdx = i;
      });
      dots.forEach(function (d, i) {
        d.classList.remove('current');
        if (i < currentIdx) d.classList.add('visited');
        else d.classList.remove('visited');
        if (i === currentIdx) d.classList.add('current');
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var target = document.getElementById(dot.getAttribute('data-target'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function scrollToModule(delta) {
      var scrollY = window.scrollY + window.innerHeight * 0.35;
      var currentIdx = 0;
      modules.forEach(function (m, i) {
        var rect = m.getBoundingClientRect();
        var top = rect.top + window.scrollY;
        if (scrollY >= top) currentIdx = i;
      });
      var nextIdx = Math.max(0, Math.min(modules.length - 1, currentIdx + delta));
      if (modules[nextIdx]) modules[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.addEventListener('keydown', function (e) {
      if (['INPUT', 'TEXTAREA'].indexOf(e.target.tagName) !== -1) return;
      if (e.target.isContentEditable) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        scrollToModule(1); e.preventDefault();
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        scrollToModule(-1); e.preventDefault();
      }
    });

    window.addEventListener('scroll', function () {
      window.requestAnimationFrame(updateProgress);
    }, { passive: true });

    updateProgress();
  }

  /* ---------------------------------------------------------
     Jargon tooltips
     --------------------------------------------------------- */

  var activeTooltip = null;

  function positionTooltip(term, tip) {
    var rect = term.getBoundingClientRect();
    document.body.appendChild(tip);
    var tipWidth = Math.min(tip.offsetWidth || 300, window.innerWidth - 16);
    var tipHeight = tip.offsetHeight;

    var left = rect.left + rect.width / 2 - tipWidth / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tipWidth - 8));
    tip.style.left = left + 'px';

    var top;
    if (rect.top - tipHeight - 12 < 0) {
      top = rect.bottom + 8;
      tip.classList.add('flip');
    } else {
      top = rect.top - tipHeight - 8;
      tip.classList.remove('flip');
    }
    tip.style.top = top + 'px';
  }

  function closeTooltip() {
    if (activeTooltip) {
      activeTooltip.classList.remove('visible');
      var toRemove = activeTooltip;
      setTimeout(function () { if (toRemove.parentNode) toRemove.parentNode.removeChild(toRemove); }, 200);
      activeTooltip = null;
    }
  }

  function initTooltips() {
    $$('.term').forEach(function (term) {
      var def = term.getAttribute('data-definition');
      if (!def) return;

      function open() {
        if (activeTooltip) closeTooltip();
        var tip = document.createElement('span');
        tip.className = 'term-tooltip';
        tip.textContent = def;
        positionTooltip(term, tip);
        window.requestAnimationFrame(function () { tip.classList.add('visible'); });
        activeTooltip = tip;
        term.classList.add('active');
      }

      function close() {
        term.classList.remove('active');
        closeTooltip();
      }

      term.addEventListener('mouseenter', open);
      term.addEventListener('mouseleave', close);
      term.addEventListener('click', function (e) {
        e.stopPropagation();
        if (activeTooltip) close();
        else open();
      });
    });

    document.addEventListener('click', closeTooltip);
    window.addEventListener('scroll', closeTooltip, { passive: true });
    window.addEventListener('resize', closeTooltip);
  }

  /* ---------------------------------------------------------
     Stakeholder network
     --------------------------------------------------------- */

  function initStakeholderNetworks() {
    $$('.stakeholder-network').forEach(function (net) {
      var actors = parseJSONAttr(net, 'data-actors');
      var edges = parseJSONAttr(net, 'data-edges');
      if (!actors || !edges) return;

      var nodesContainer = $('.network-nodes', net);
      var svg = $('.network-edges', net);
      var detail = $('.network-detail', net) || $('#network-detail-' + net.id, document);

      if (!nodesContainer || !svg) return;

      // Set SVG viewbox to match actor coordinate space (0-100 on both axes)
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none');

      // Find actor by id
      function getActor(id) { return actors.filter(function (a) { return a.id === id; })[0]; }

      // Draw edges first (behind nodes)
      var edgeEls = [];
      edges.forEach(function (e) {
        var from = getActor(e.from);
        var to = getActor(e.to);
        if (!from || !to) return;

        var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', from.x);
        line.setAttribute('y1', from.y);
        line.setAttribute('x2', to.x);
        line.setAttribute('y2', to.y);
        line.setAttribute('class', 'network-edge ' + (e.strength || 'strong'));
        line.setAttribute('vector-effect', 'non-scaling-stroke');
        line.setAttribute('data-from', e.from);
        line.setAttribute('data-to', e.to);
        svg.appendChild(line);

        if (e.label) {
          var label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          label.setAttribute('x', (from.x + to.x) / 2);
          label.setAttribute('y', (from.y + to.y) / 2 - 1.5);
          label.setAttribute('class', 'network-edge-label');
          label.textContent = decodeHTML(e.label);
          svg.appendChild(label);
        }
        edgeEls.push(line);
      });

      // Draw nodes
      actors.forEach(function (a) {
        var node = document.createElement('button');
        node.className = 'network-node';
        node.type = 'button';
        node.textContent = decodeHTML(a.label);
        node.style.left = a.x + '%';
        node.style.top = a.y + '%';
        node.style.setProperty('--node-color', a.color || 'var(--color-accent)');
        node.setAttribute('data-actor-id', a.id);
        node.addEventListener('mouseenter', function () { highlight(a.id); });
        node.addEventListener('mouseleave', function () { clearHighlight(); });
        node.addEventListener('click', function () { showDetail(a); });
        node.addEventListener('focus', function () { showDetail(a); highlight(a.id); });
        nodesContainer.appendChild(node);
      });

      function highlight(actorId) {
        edgeEls.forEach(function (line) {
          if (line.getAttribute('data-from') === actorId || line.getAttribute('data-to') === actorId) {
            line.classList.add('highlighted');
          }
        });
        $$('.network-node', net).forEach(function (n) {
          if (n.getAttribute('data-actor-id') === actorId) n.classList.add('active');
        });
      }

      function clearHighlight() {
        edgeEls.forEach(function (line) { line.classList.remove('highlighted'); });
        $$('.network-node.active', net).forEach(function (n) { n.classList.remove('active'); });
      }

      function showDetail(a) {
        if (!detail) return;
        detail.innerHTML =
          '<div class="network-detail-title" style="color: ' + (a.color || 'var(--color-accent)') + '">' + decodeHTML(a.label) + '</div>' +
          (a.goal       ? '<div class="network-detail-row"><span>Goal</span><span>' + decodeHTML(a.goal) + '</span></div>' : '') +
          (a.constraint ? '<div class="network-detail-row"><span>Constraint</span><span>' + decodeHTML(a.constraint) + '</span></div>' : '') +
          (a.belief     ? '<div class="network-detail-row"><span>Believes</span><span>' + decodeHTML(a.belief) + '</span></div>' : '');
      }
    });
  }

  /* ---------------------------------------------------------
     Causal chain
     --------------------------------------------------------- */

  function initCausalChains() {
    $$('.causal-chain').forEach(function (chain) {
      var steps = parseJSONAttr(chain, 'data-steps');
      if (!steps) return;

      var stepsContainer = $('.chain-steps', chain);
      var nextBtn = $('.chain-next-btn', chain);
      var allBtn = $('.chain-all-btn', chain);
      var resetBtn = $('.chain-reset-btn', chain);
      var progress = $('.chain-progress', chain);

      steps.forEach(function (s, i) {
        var step = document.createElement('div');
        step.className = 'chain-step';
        step.setAttribute('data-idx', i);
        step.innerHTML =
          '<div class="chain-event">' + decodeHTML(s.event) + '</div>' +
          (s.because  ? '<div class="chain-because">' + decodeHTML(s.because) + '</div>' : '') +
          (s.evidence ? '<div class="chain-evidence">' + decodeHTML(s.evidence) + '</div>' : '');
        stepsContainer.appendChild(step);

        if (i < steps.length - 1) {
          var connector = document.createElement('div');
          connector.className = 'chain-connector';
          connector.setAttribute('data-idx', i);
          connector.textContent = '↓';
          stepsContainer.appendChild(connector);
        }
      });

      var revealed = 0;

      function updateProgress() {
        if (progress) progress.textContent = revealed + ' / ' + steps.length + ' links';
        if (nextBtn) nextBtn.disabled = revealed >= steps.length;
      }

      function revealNext() {
        if (revealed >= steps.length) return;
        var stepEl = $$('.chain-step', chain)[revealed];
        var connector = $$('.chain-connector', chain)[revealed - 1];
        if (stepEl) stepEl.classList.add('revealed');
        if (connector) connector.classList.add('revealed');
        revealed++;
        updateProgress();
      }

      function revealAll() {
        while (revealed < steps.length) revealNext();
      }

      function reset() {
        revealed = 0;
        $$('.chain-step', chain).forEach(function (el) { el.classList.remove('revealed'); });
        $$('.chain-connector', chain).forEach(function (el) { el.classList.remove('revealed'); });
        updateProgress();
      }

      if (nextBtn)  nextBtn.addEventListener('click', revealNext);
      if (allBtn)   allBtn.addEventListener('click', revealAll);
      if (resetBtn) resetBtn.addEventListener('click', reset);

      updateProgress();
      revealNext(); // reveal first step automatically
    });
  }

  /* ---------------------------------------------------------
     Timeline scrubber
     --------------------------------------------------------- */

  function initTimelineScrubbers() {
    $$('.timeline-scrubber').forEach(function (scr) {
      var events = parseJSONAttr(scr, 'data-events');
      if (!events || !events.length) return;

      var range = $('.timeline-range', scr);
      var fill = $('.timeline-fill', scr);
      var markersEl = $('.timeline-markers', scr);
      var dateEl = $('.timeline-date', scr);
      var labelEl = $('.timeline-label', scr);
      var detailEl = $('.timeline-detail', scr);

      if (range) {
        range.min = 0;
        range.max = events.length - 1;
        range.value = 0;
      }

      if (markersEl) {
        markersEl.innerHTML = '';
        events.forEach(function (ev, i) {
          var span = document.createElement('span');
          span.textContent = ev.date;
          if (i === 0) span.classList.add('active');
          markersEl.appendChild(span);
        });
      }

      function render(i) {
        var ev = events[i];
        if (!ev) return;
        if (dateEl)   dateEl.textContent = decodeHTML(ev.date || '');
        if (labelEl)  labelEl.textContent = decodeHTML(ev.label || '');
        if (detailEl) detailEl.textContent = decodeHTML(ev.detail || '');

        var pct = events.length > 1 ? (i / (events.length - 1)) * 100 : 0;
        if (fill) fill.style.width = pct + '%';

        if (markersEl) {
          $$('span', markersEl).forEach(function (s, idx) {
            if (idx === i) s.classList.add('active');
            else s.classList.remove('active');
          });
        }
      }

      if (range) {
        range.addEventListener('input', function () { render(parseInt(range.value, 10)); });
      }
      render(0);
    });
  }

  /* ---------------------------------------------------------
     Decision fork
     --------------------------------------------------------- */

  window.selectForkBranch = function (btn) {
    var fork = btn.closest('.decision-fork');
    if (!fork) return;
    $$('.fork-branch', fork).forEach(function (b) {
      if (b === btn) b.classList.toggle('expanded');
      else b.classList.remove('expanded');
    });
  };

  /* ---------------------------------------------------------
     Perspective switcher
     --------------------------------------------------------- */

  window.showPerspective = function (btn) {
    var switcher = btn.closest('.perspective-switcher');
    if (!switcher) return;
    var view = btn.getAttribute('data-view');
    $$('.perspective-tab', switcher).forEach(function (t) { t.classList.remove('active'); });
    $$('.perspective-view', switcher).forEach(function (v) { v.classList.remove('active'); });
    btn.classList.add('active');
    var target = $('#perspective-' + view, switcher);
    if (target) target.classList.add('active');
  };

  /* ---------------------------------------------------------
     Counterfactual slider
     --------------------------------------------------------- */

  function initCounterfactualSliders() {
    $$('.counterfactual-slider').forEach(function (slider) {
      var outcomes = parseJSONAttr(slider, 'data-outcomes');
      if (!outcomes || !outcomes.length) return;

      var range = $('.slider-range', slider);
      var markers = $$('.slider-markers span', slider);
      var labelEl = $('.outcome-label', slider);
      var resultEl = $('.outcome-result', slider);
      var outcomeBox = $('.slider-outcome', slider);

      if (range) {
        range.min = 0;
        range.max = outcomes.length - 1;
      }

      function render(i) {
        var o = outcomes[i];
        if (!o) return;
        if (labelEl)  labelEl.textContent = decodeHTML(o.label || '');
        if (resultEl) resultEl.textContent = decodeHTML(o.result || '');
        if (outcomeBox) {
          outcomeBox.classList.remove('success', 'warning', 'error', 'neutral');
          outcomeBox.classList.add(o.color || 'neutral');
        }
        markers.forEach(function (m, idx) {
          if (idx === i) m.classList.add('active');
          else m.classList.remove('active');
        });
      }

      if (range) {
        range.addEventListener('input', function () { render(parseInt(range.value, 10)); });
        render(parseInt(range.value, 10));
      } else {
        render(0);
      }
    });
  }

  /* ---------------------------------------------------------
     Quiz
     --------------------------------------------------------- */

  window.selectOption = function (btn) {
    var block = btn.closest('.quiz-question-block');
    if (!block) return;
    $$('.quiz-option', block).forEach(function (o) { o.classList.remove('selected'); });
    btn.classList.add('selected');
  };

  window.checkQuiz = function (containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;
    $$('.quiz-question-block', container).forEach(function (block) {
      var correct = block.getAttribute('data-correct');
      var selected = $('.quiz-option.selected', block);
      var feedback = $('.quiz-feedback', block);
      if (!selected) {
        if (feedback) {
          feedback.textContent = 'Pick an answer first.';
          feedback.className = 'quiz-feedback show error';
        }
        return;
      }
      var picked = selected.getAttribute('data-value');
      if (picked === correct) {
        selected.classList.add('correct');
        if (feedback) {
          feedback.textContent = block.getAttribute('data-explanation-right') || 'Correct.';
          feedback.className = 'quiz-feedback show success';
        }
      } else {
        selected.classList.add('incorrect');
        $$('.quiz-option', block).forEach(function (o) {
          if (o.getAttribute('data-value') === correct) o.classList.add('correct');
        });
        if (feedback) {
          feedback.textContent = block.getAttribute('data-explanation-wrong') || 'Not quite.';
          feedback.className = 'quiz-feedback show error';
        }
      }
    });
  };

  window.resetQuiz = function (containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;
    $$('.quiz-option', container).forEach(function (o) {
      o.classList.remove('selected', 'correct', 'incorrect');
    });
    $$('.quiz-feedback', container).forEach(function (f) {
      f.textContent = '';
      f.className = 'quiz-feedback';
    });
  };

  /* ---------------------------------------------------------
     Checkpoints
     --------------------------------------------------------- */

  window.checkpointAnswer = function (btn, feedbackText) {
    var cp = btn.closest('.checkpoint');
    if (!cp) return;
    var correct = btn.getAttribute('data-correct') === 'true';
    var feedback = $('.checkpoint-feedback', cp);
    $$('.checkpoint-option', cp).forEach(function (o) { o.disabled = true; });
    btn.classList.add(correct ? 'correct' : 'incorrect');
    if (feedback) {
      feedback.textContent = feedbackText || (correct ? 'Right.' : 'Not quite.');
      feedback.className = 'checkpoint-feedback show ' + (correct ? 'success' : 'error');
    }
  };

  function initCheckpointOrder() {
    $$('.checkpoint-order').forEach(function (cp) {
      var correct = (cp.getAttribute('data-correct-order') || '').split(',');
      var container = $('.checkpoint-draggables', cp);
      if (!container) return;

      var dragSrc = null;

      $$('.checkpoint-draggable', container).forEach(function (item) {
        item.addEventListener('dragstart', function (e) {
          dragSrc = item;
          item.classList.add('dragging');
          if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        });
        item.addEventListener('dragend', function () { item.classList.remove('dragging'); });
        item.addEventListener('dragover', function (e) { e.preventDefault(); item.classList.add('drop-target'); });
        item.addEventListener('dragleave', function () { item.classList.remove('drop-target'); });
        item.addEventListener('drop', function (e) {
          e.preventDefault();
          item.classList.remove('drop-target');
          if (dragSrc && dragSrc !== item) {
            var srcNext = dragSrc.nextSibling;
            item.parentNode.insertBefore(dragSrc, item);
            check();
          }
        });
      });

      function check() {
        var order = $$('.checkpoint-draggable', container).map(function (i) { return i.getAttribute('data-id'); });
        var matches = order.every(function (id, idx) { return id === correct[idx]; });
        var feedback = $('.checkpoint-feedback', cp);
        if (feedback) {
          if (matches) {
            feedback.textContent = 'Order matches.';
            feedback.className = 'checkpoint-feedback show success';
          } else {
            feedback.textContent = 'Not the right sequence yet — try again.';
            feedback.className = 'checkpoint-feedback show error';
          }
        }
      }
    });
  }

  /* ---------------------------------------------------------
     Recap rail (persistent sidebar with module summaries)
     --------------------------------------------------------- */

  function initRecapRail() {
    var recaps = $$('.module-recap');
    if (recaps.length === 0) return;

    var rail = document.createElement('div');
    rail.className = 'recap-rail';
    rail.innerHTML =
      '<button class="recap-rail-toggle" aria-label="Open recap">What matters so far</button>' +
      '<div class="recap-rail-panel">' +
        '<button class="recap-rail-close" aria-label="Close recap">×</button>' +
        '<div class="recap-rail-content"></div>' +
      '</div>';

    var content = $('.recap-rail-content', rail);
    recaps.forEach(function (r, i) {
      var moduleEl = r.closest('.module');
      var title = moduleEl ? $('.module-title', moduleEl) : null;
      var list = $('.recap-list', r);
      var clone = document.createElement('div');
      clone.className = 'recap-rail-module';
      clone.innerHTML = '<h4>' + (title ? title.textContent : 'Module ' + (i + 1)) + '</h4>' +
                        (list ? list.outerHTML : '');
      content.appendChild(clone);
    });

    document.body.appendChild(rail);

    var toggle = $('.recap-rail-toggle', rail);
    var close = $('.recap-rail-close', rail);
    if (toggle) toggle.addEventListener('click', function () { rail.classList.toggle('open'); });
    if (close) close.addEventListener('click', function () { rail.classList.remove('open'); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') rail.classList.remove('open');
    });
  }

  /* ---------------------------------------------------------
     Initialization
     --------------------------------------------------------- */

  function boot() {
    initScrollReveal();
    initNav();
    initTooltips();
    initStakeholderNetworks();
    initCausalChains();
    initTimelineScrubbers();
    initCounterfactualSliders();
    initCheckpointOrder();
    initRecapRail();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
