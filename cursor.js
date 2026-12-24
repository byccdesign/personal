    /* =========================
    BEFORE / AFTER SLIDER
    ========================= */
    const beforeAfterSliders = document.querySelectorAll('[data-before-after-slider]');

    beforeAfterSliders.forEach((slider) => {
      const range = slider.querySelector('.case-before-after__range');
      if (!range) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let previewFrame;
      let previewHasRun = false;
      let userInteracted = false;

      const setReveal = (nextValue) => {
        const value = Math.min(100, Math.max(0, Number(nextValue) || 0));
        range.value = String(value);
        slider.style.setProperty('--reveal', `${value}%`);
      };

      const updateReveal = () => setReveal(range.value);

      const stopPreview = () => {
        userInteracted = true;
        if (previewFrame) window.cancelAnimationFrame(previewFrame);
        slider.classList.remove('is-previewing');
      };

      const previewReveal = () => {
        if (previewHasRun || userInteracted || reducedMotion.matches) return;
        previewHasRun = true;
        slider.classList.add('is-previewing');

        const points = [
          { value: Number(range.value) || 50, at: 0 },
          { value: 72, at: 0.34 },
          { value: 28, at: 0.68 },
          { value: 50, at: 1 }
        ];
        const duration = 1800;
        const start = performance.now();
        const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

        const render = (now) => {
          if (userInteracted) {
            slider.classList.remove('is-previewing');
            return;
          }

          const progress = Math.min(1, (now - start) / duration);
          let from = points[0];
          let to = points[points.length - 1];

          for (let i = 0; i < points.length - 1; i += 1) {
            if (progress >= points[i].at && progress <= points[i + 1].at) {
              from = points[i];
              to = points[i + 1];
              break;
            }
          }

          const segmentProgress = (progress - from.at) / Math.max(0.001, to.at - from.at);
          setReveal(from.value + (to.value - from.value) * ease(segmentProgress));

          if (progress < 1) {
            previewFrame = window.requestAnimationFrame(render);
          } else {
            slider.classList.remove('is-previewing');
          }
        };

        previewFrame = window.requestAnimationFrame(render);
      };

      range.addEventListener('input', updateReveal);
      ['pointerdown', 'keydown', 'focus'].forEach((eventName) => {
        range.addEventListener(eventName, stopPreview);
      });
      updateReveal();

      const previewObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            previewReveal();
            previewObserver.unobserve(slider);
          }
        });
      }, { threshold: 0.45, rootMargin: '0px 0px -12% 0px' });

      previewObserver.observe(slider);
    });

    /* =========================
    MEDIA SHOWCASE
    ========================= */
    const mediaShowcases = document.querySelectorAll('[data-media-showcase]');

    mediaShowcases.forEach((showcase) => {
      const links = [...showcase.querySelectorAll('[data-showcase-link]')];
      const image = showcase.querySelector('[data-showcase-image]');
      const media = showcase.querySelector('.case-media-showcase__media');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const shouldAutoplay = showcase.dataset.showcaseAutoplay === 'true' && !reducedMotion.matches;
      const autoplayDelay = Number(showcase.dataset.showcaseInterval) || 2600;
      let activeIndex = -1;
      let transitionTimer;
      let autoplayTimer;
      let resumeTimer;
      let isShowcaseVisible = false;

      if (!links.length || !image) return;
      showcase.style.setProperty('--showcase-duration', `${autoplayDelay}ms`);

      const resetProgress = () => {
        links.forEach((item) => item.classList.remove('is-progressing'));
        if (!shouldAutoplay || !isShowcaseVisible) return;
        const activeLink = links[activeIndex];
        if (!activeLink) return;
        void activeLink.offsetWidth;
        activeLink.classList.add('is-progressing');
      };

      const setActive = (index) => {
        const nextIndex = Math.min(links.length - 1, Math.max(0, index));
        if (nextIndex === activeIndex) return;

        const link = links[nextIndex];
        activeIndex = nextIndex;
        links.forEach((item, itemIndex) => {
          item.classList.toggle('is-active', itemIndex === nextIndex);
          item.setAttribute('aria-current', itemIndex === nextIndex ? 'true' : 'false');
        });

        media?.classList.add('is-changing');
        window.clearTimeout(transitionTimer);
        image.src = link.dataset.showcaseSrc || image.src;
        image.alt = link.dataset.showcaseAlt || '';
        transitionTimer = window.setTimeout(() => {
          media?.classList.remove('is-changing');
        }, 180);
        resetProgress();
      };

      const stopAutoplay = () => {
        window.clearInterval(autoplayTimer);
        window.clearTimeout(resumeTimer);
        autoplayTimer = null;
        resumeTimer = null;
        links.forEach((item) => item.classList.remove('is-progressing'));
      };

      const startAutoplay = () => {
        if (!shouldAutoplay || autoplayTimer || !isShowcaseVisible) return;
        resetProgress();
        autoplayTimer = window.setInterval(() => {
          setActive(activeIndex + 1 >= links.length ? 0 : activeIndex + 1);
        }, autoplayDelay);
      };

      links.forEach((link, index) => {
        link.addEventListener('click', (event) => {
          event.preventDefault();
          stopAutoplay();
          setActive(index);
          resumeTimer = window.setTimeout(startAutoplay, autoplayDelay);
        });
      });

      setActive(0);

      if (shouldAutoplay) {
        const showcaseObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            isShowcaseVisible = entry.isIntersecting;
            if (isShowcaseVisible) startAutoplay();
            else stopAutoplay();
          });
        }, { threshold: 0.42 });

        showcaseObserver.observe(showcase);
      }
    });

    /* =========================
    OPT-IN IFRAME INTERACTION
    ========================= */
    const interactiveEmbeds = [...document.querySelectorAll('[data-interactive-embed]')];

    if (interactiveEmbeds.length) {
      let activeEmbed = null;

      const releaseEmbed = (embed, { restoreFocus = false } = {}) => {
        if (!embed) return;
        const frame = embed.querySelector('iframe');
        const gate = embed.querySelector('.interactive-embed__gate');
        embed.classList.remove('is-active');
        embed.setAttribute('data-embed-active', 'false');
        frame?.setAttribute('tabindex', '-1');
        if (activeEmbed === embed) activeEmbed = null;
        if (restoreFocus) gate?.focus({ preventScroll: true });
      };

      const activateEmbed = (embed) => {
        if (activeEmbed && activeEmbed !== embed) releaseEmbed(activeEmbed);
        const frame = embed.querySelector('iframe');
        embed.classList.add('is-active');
        embed.setAttribute('data-embed-active', 'true');
        frame?.setAttribute('tabindex', '0');
        activeEmbed = embed;
        frame?.focus({ preventScroll: true });
      };

      interactiveEmbeds.forEach((embed) => {
        const gate = embed.querySelector('.interactive-embed__gate');
        const release = embed.querySelector('.interactive-embed__release');
        const frame = embed.querySelector('iframe');
        embed.classList.add('embed-gating-ready');
        embed.setAttribute('data-embed-active', 'false');
        frame?.setAttribute('tabindex', '-1');
        gate?.addEventListener('click', () => activateEmbed(embed));
        release?.addEventListener('click', () => releaseEmbed(embed, { restoreFocus: true }));
      });

      document.addEventListener('pointerdown', (event) => {
        if (activeEmbed && !activeEmbed.contains(event.target)) releaseEmbed(activeEmbed);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && activeEmbed) releaseEmbed(activeEmbed, { restoreFocus: true });
      });

      window.addEventListener('message', (event) => {
        if (event.data?.type !== 'mymind:release-embed') return;
        const embed = interactiveEmbeds.find((item) => item.querySelector('iframe')?.contentWindow === event.source);
        if (embed) releaseEmbed(embed, { restoreFocus: true });
      });
    }

    /* =========================
    TEXT LOOP
    ========================= */

    const textLoops = document.querySelectorAll('[data-text-loop]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    textLoops.forEach((loop) => {
      const texts = (loop.dataset.texts || loop.textContent || '')
        .split('|')
        .map((text) => text.trim())
        .filter(Boolean);

      if (!texts.length) return;

      const interval = Number(loop.dataset.interval) || 2200;
      let currentIndex = 0;
      let currentItem = document.createElement('span');
      currentItem.className = 'about-text-loop__item';
      currentItem.textContent = texts[currentIndex];
      loop.textContent = '';
      loop.appendChild(currentItem);
      loop.style.width = `${currentItem.offsetWidth}px`;

      if (texts.length < 2 || prefersReducedMotion.matches) return;

      window.setInterval(() => {
        if (document.hidden) return;

        const previousItem = currentItem;
        currentIndex = (currentIndex + 1) % texts.length;

        const nextItem = document.createElement('span');
        nextItem.className = 'about-text-loop__item is-entering';
        nextItem.textContent = texts[currentIndex];
        loop.appendChild(nextItem);

        loop.style.width = `${nextItem.offsetWidth}px`;
        previousItem.classList.add('is-leaving');

        window.setTimeout(() => {
          previousItem.remove();
          nextItem.classList.remove('is-entering');
          currentItem = nextItem;
        }, 560);
      }, interval);
    });

    /* =========================
    METRIC COUNT-UP
    ========================= */

    const metricValues = document.querySelectorAll('.project-metric__value');

    function animateMetricValue(metric) {
      const textNode = Array.from(metric.childNodes).find((node) => (
        node.nodeType === Node.TEXT_NODE && /\d/.test(node.textContent || '')
      ));

      if (!textNode) return;

      const originalText = textNode.textContent || '';
      const numberMatch = originalText.match(/(\d+(?:\.\d+)?)/);
      if (!numberMatch) return;

      const targetValue = Number(numberMatch[1]);
      if (!Number.isFinite(targetValue)) return;

      const prefix = originalText.slice(0, numberMatch.index);
      const suffix = originalText.slice((numberMatch.index || 0) + numberMatch[1].length);
      const decimals = numberMatch[1].includes('.') ? numberMatch[1].split('.')[1].length : 0;
      const duration = Number(metric.dataset.countDuration) || 1200;
      const startTime = performance.now();

      function render(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = targetValue * eased;
        const displayValue = decimals
          ? currentValue.toFixed(decimals)
          : String(Math.round(currentValue));

        textNode.textContent = `${prefix}${displayValue}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(render);
        } else {
          textNode.textContent = originalText;
        }
      }

      requestAnimationFrame(render);
    }

    if (!prefersReducedMotion.matches) {
      window.setTimeout(() => {
        metricValues.forEach(animateMetricValue);
      }, 220);
    }

    const featuredWorks = document.querySelectorAll('[data-case-study-url]');
    const floatingCaseTooltip = document.querySelector('.floating-case-tooltip');

    featuredWorks.forEach((featuredWork) => {
      let pointerStartX = 0;
      let pointerStartY = 0;
      let pointerMoved = false;

      function moveCaseTooltip(event) {
        if (!floatingCaseTooltip) return;
        floatingCaseTooltip.textContent = featuredWork.dataset.tooltip || 'View Case Study';
        floatingCaseTooltip.style.setProperty('--tooltip-x', `${event.clientX}px`);
        floatingCaseTooltip.style.setProperty('--tooltip-y', `${event.clientY}px`);
      }

      function showCaseTooltip() {
        floatingCaseTooltip?.classList.add('is-visible');
      }

      function hideCaseTooltip() {
        floatingCaseTooltip?.classList.remove('is-visible');
      }

      function centerCaseTooltip() {
        if (!floatingCaseTooltip) return;
        const rect = featuredWork.getBoundingClientRect();
        floatingCaseTooltip.textContent = featuredWork.dataset.tooltip || 'View Case Study';
        floatingCaseTooltip.style.setProperty('--tooltip-x', `${rect.left + rect.width / 2}px`);
        floatingCaseTooltip.style.setProperty('--tooltip-y', `${rect.top + 24}px`);
      }

      featuredWork.addEventListener('pointerenter', (event) => {
        moveCaseTooltip(event);
        showCaseTooltip();
      });

      featuredWork.addEventListener('pointermove', moveCaseTooltip);
      featuredWork.addEventListener('pointerleave', hideCaseTooltip);
      featuredWork.addEventListener('focus', () => {
        centerCaseTooltip();
        showCaseTooltip();
      });
      featuredWork.addEventListener('blur', hideCaseTooltip);

      featuredWork.addEventListener('pointerdown', (event) => {
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        pointerMoved = false;
      });

      featuredWork.addEventListener('pointermove', (event) => {
        const distanceX = Math.abs(event.clientX - pointerStartX);
        const distanceY = Math.abs(event.clientY - pointerStartY);
        pointerMoved = pointerMoved || distanceX > 8 || distanceY > 8;
      });

      featuredWork.addEventListener('click', (event) => {
        if (pointerMoved || event.target.closest('a, button')) return;
        if (featuredWork.dataset.openNewWindow === 'true') {
          window.open(featuredWork.dataset.caseStudyUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        window.location.href = featuredWork.dataset.caseStudyUrl;
      });

      featuredWork.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (featuredWork.dataset.openNewWindow === 'true') {
          window.open(featuredWork.dataset.caseStudyUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        window.location.href = featuredWork.dataset.caseStudyUrl;
      });
    });

    const draggableCarousels = document.querySelectorAll('[data-draggable-carousel]');

    draggableCarousels.forEach((carousel) => {
      let activePointerId = null;
      let startX = 0;
      let startScrollLeft = 0;
      let didDrag = false;

      carousel.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;

        activePointerId = event.pointerId;
        startX = event.clientX;
        startScrollLeft = carousel.scrollLeft;
        didDrag = false;
        carousel.classList.add('is-dragging');
        carousel.setPointerCapture(event.pointerId);
      });

      carousel.addEventListener('pointermove', (event) => {
        if (event.pointerId !== activePointerId) return;

        const distance = event.clientX - startX;
        if (!didDrag && Math.abs(distance) <= 8) return;

        didDrag = true;
        carousel.scrollLeft = startScrollLeft - distance;
        event.preventDefault();
      });

      const finishDrag = (event) => {
        if (event.pointerId !== activePointerId) return;
        activePointerId = null;
        carousel.classList.remove('is-dragging');
      };

      carousel.addEventListener('pointerup', finishDrag);
      carousel.addEventListener('pointercancel', finishDrag);
      carousel.addEventListener('lostpointercapture', finishDrag);

      carousel.addEventListener('keydown', (event) => {
        const step = Math.max(120, carousel.clientWidth * 0.8);
        const behavior = prefersReducedMotion.matches ? 'auto' : 'smooth';

        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          carousel.scrollBy({ left: event.key === 'ArrowRight' ? step : -step, behavior });
        } else if (event.key === 'Home') {
          event.preventDefault();
          carousel.scrollTo({ left: 0, behavior });
        } else if (event.key === 'End') {
          event.preventDefault();
          carousel.scrollTo({ left: carousel.scrollWidth, behavior });
        }
      });
    });

    const horizontalGalleries = [...document.querySelectorAll('[data-horizontal-gallery]')];
    if (horizontalGalleries.length) {
      if (prefersReducedMotion.matches) {
        horizontalGalleries.forEach((gallery) => gallery.classList.add('is-static'));
      } else {
        let galleryFrame = 0;

        const measureGalleries = () => {
          horizontalGalleries.forEach((gallery) => {
            const carousel = gallery.querySelector('[data-draggable-carousel]');
            if (!carousel) return;

            const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
            const stickyTop = Math.max(24, (window.innerHeight - carousel.offsetHeight) / 2);
            gallery.style.setProperty('--gallery-sticky-top', `${stickyTop}px`);
            gallery.style.height = `${carousel.offsetHeight + maxScroll}px`;
            gallery.dataset.scrollDistance = String(maxScroll);
            gallery.dataset.stickyTop = String(stickyTop);
          });
          syncGalleries();
        };

        const syncGalleries = () => {
          galleryFrame = 0;
          horizontalGalleries.forEach((gallery) => {
            const carousel = gallery.querySelector('[data-draggable-carousel]');
            if (!carousel) return;

            const maxScroll = Number(gallery.dataset.scrollDistance) || 0;
            if (!maxScroll) return;

            const stickyTop = Number(gallery.dataset.stickyTop) || 0;
            const galleryTop = gallery.getBoundingClientRect().top;
            const progress = Math.min(1, Math.max(0, (stickyTop - galleryTop) / maxScroll));
            carousel.scrollLeft = progress * maxScroll;
          });
        };

        const requestGallerySync = () => {
          if (!galleryFrame) galleryFrame = window.requestAnimationFrame(syncGalleries);
        };

        window.addEventListener('scroll', requestGallerySync, { passive: true });
        window.addEventListener('resize', measureGalleries, { passive: true });
        window.addEventListener('load', measureGalleries, { once: true });
        if ('ResizeObserver' in window) {
          const galleryResizeObserver = new ResizeObserver(measureGalleries);
          horizontalGalleries.forEach((gallery) => {
            const carousel = gallery.querySelector('[data-draggable-carousel]');
            if (carousel) galleryResizeObserver.observe(carousel);
          });
        }
        measureGalleries();
      }
    }

    const motionPreviewVideos = [...document.querySelectorAll('[data-motion-preview]')];
    const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const collaboration = document.querySelector('.about-collaboration');
    if (collaboration && 'IntersectionObserver' in window) {
      const heading = collaboration.querySelector('h3');
      const label = heading.textContent.trim();
      heading.setAttribute('aria-label', label);
      const letters = document.createDocumentFragment();
      let index = 0;

      for (const word of label.split(/\s+/)) {
        if (index) letters.append(' ');
        const group = document.createElement('span');
        group.className = 'about-collaboration__word';
        group.setAttribute('aria-hidden', 'true');
        for (const character of word) {
          const letter = document.createElement('span');
          letter.className = 'about-collaboration__letter';
          letter.style.setProperty('--letter-delay', `${index++ * 42}ms`);
          letter.textContent = character;
          group.append(letter);
        }
        letters.append(group);
      }

      heading.replaceChildren(letters);
      function alignCollaborationGradient() {
        for (const group of heading.children) {
          for (const letter of group.children) {
            const x = group.offsetLeft + letter.offsetLeft;
            const y = group.offsetTop + letter.offsetTop;
            letter.style.backgroundPosition = `${-x}px ${-y}px`;
            letter.style.backgroundSize = `${heading.clientWidth}px ${heading.clientHeight}px`;
          }
        }
      }

      alignCollaborationGradient();
      if ('ResizeObserver' in window) {
        const gradientObserver = new ResizeObserver(alignCollaborationGradient);
        gradientObserver.observe(heading);
      }
      document.fonts?.ready.then(alignCollaborationGradient);
      collaboration.classList.add('has-entrance');
      const collaborationObserver = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          collaboration.classList.add('is-in-view');
        } else if (!entry.isIntersecting) {
          collaboration.classList.remove('is-in-view');
        }
      }, { threshold: [0, 0.35] });
      collaborationObserver.observe(collaboration);
    }

    if (motionPreviewVideos.length && !reducedMotionPreference.matches && 'IntersectionObserver' in window) {
      const motionPreviewObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) target.play().catch(() => {});
          else target.pause();
        });
      }, { threshold: 0.25 });

      motionPreviewVideos.forEach((video) => motionPreviewObserver.observe(video));
      reducedMotionPreference.addEventListener('change', (event) => {
        if (event.matches) motionPreviewVideos.forEach((video) => video.pause());
      });
    }

    const emailLinks = document.querySelectorAll('.brand-other__intro a[href^="mailto:"]');
    let copiedTimer;

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }

      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.top = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Clipboard copy failed');
      } finally {
        textArea.remove();
      }
    }

    const copyStatus = document.querySelector('[data-copy-status]');
    if (copyStatus) {
      // Keep the live region visible above the mobile menu and outside its inert panel.
      const check = document.querySelector('.nav-contact__check-icon').cloneNode(true);
      check.removeAttribute('class');
      const message = document.createElement('span');
      copyStatus.append(check, message);
      document.body.append(copyStatus);

      let toastTimer;
      document.querySelectorAll('[data-copy-email]').forEach((button) => {
        let feedbackTimer;
        button.addEventListener('click', async () => {
          try {
            await copyText(button.textContent.trim());
            copyStatus.classList.remove('is-error');
            message.textContent = 'Email copied';
            button.classList.add('is-copied');
            window.clearTimeout(feedbackTimer);
            feedbackTimer = window.setTimeout(() => button.classList.remove('is-copied'), 1800);
          } catch {
            button.classList.remove('is-copied');
            copyStatus.classList.add('is-error');
            message.textContent = 'Could not copy email';
          }

          copyStatus.classList.add('is-visible');
          window.clearTimeout(toastTimer);
          toastTimer = window.setTimeout(() => {
            copyStatus.classList.remove('is-visible');
            toastTimer = window.setTimeout(() => { message.textContent = ''; }, 200);
          }, 2200);
        });
      });
    }

    emailLinks.forEach((link) => {
      link.addEventListener('click', async (event) => {
        event.preventDefault();

        const email = link.href.replace(/^mailto:/, '').split('?')[0];
        try {
          await copyText(decodeURIComponent(email));
        } catch (error) {
          window.location.href = link.href;
          return;
        }

        emailLinks.forEach((emailLink) => {
          emailLink.classList.remove('is-copied');
        });

        link.classList.add('is-copied');
        window.clearTimeout(copiedTimer);
        copiedTimer = window.setTimeout(() => {
          link.classList.remove('is-copied');
        }, 1400);
      });
    });

    /* =========================
    BRAND PROJECT MODAL
    ========================= */

    const brandProjectModal = document.querySelector('.brand-project-modal');
    const brandProjectTriggers = document.querySelectorAll('[data-project-modal]');

    if (brandProjectModal && brandProjectTriggers.length) {
      const modalPanel = brandProjectModal.querySelector('.brand-project-modal__panel');
      const closeButton = brandProjectModal.querySelector('.brand-project-modal__close');
      const modalTitle = brandProjectModal.querySelector('#brand-project-modal-title');
      const modalCategory = brandProjectModal.querySelector('.brand-project-modal__category');
      const modalDescription = brandProjectModal.querySelector('.brand-project-modal__description');
      const modalMeta = brandProjectModal.querySelector('.brand-project-modal__meta');
      const modalMedia = brandProjectModal.querySelector('.brand-project-modal__media');
      const modalVideo = modalMedia.querySelector('video');
      const modalImage = modalMedia.querySelector('img');
      const modalGallery = brandProjectModal.querySelector('.brand-project-modal__gallery');
      let activeProjectTrigger = null;

      function setModalContent(trigger) {
        modalTitle.textContent = trigger.dataset.projectTitle || '';
        modalCategory.textContent = trigger.dataset.projectCategory || '';
        modalDescription.textContent = trigger.dataset.projectDescription || '';
        modalMeta.textContent = trigger.dataset.projectMeta || '';

        const hideFeatureMedia = trigger.dataset.projectHideFeatureMedia === 'true';
        const image = hideFeatureMedia ? '' : trigger.dataset.projectImage || '';
        const video = hideFeatureMedia ? '' : trigger.dataset.projectVideo || '';
        const alt = trigger.dataset.projectAlt || '';

        modalMedia.hidden = hideFeatureMedia;
        if (image) {
          modalImage.src = image;
        } else {
          modalImage.removeAttribute('src');
        }
        modalImage.alt = alt;
        if (image) {
          modalVideo.poster = image;
        } else {
          modalVideo.removeAttribute('poster');
        }
        modalMedia.classList.toggle('has-video', Boolean(video));

        modalVideo.pause();
        modalVideo.removeAttribute('src');

        if (video) {
          modalVideo.src = video;
          modalVideo.load();
        }

        modalGallery.innerHTML = '';

        let galleryItems = [];

        try {
          galleryItems = JSON.parse(trigger.dataset.projectGallery || '[]');
        } catch (error) {
          galleryItems = [];
        }

        galleryItems.forEach((item) => {
          if (!item.src) return;

          const galleryFigure = document.createElement('figure');
          galleryFigure.className = `brand-project-modal__gallery-item is-${item.layout || 'full'}`;

          const galleryImage = document.createElement('img');
          galleryImage.src = item.src;
          galleryImage.alt = item.alt || '';
          galleryImage.loading = 'lazy';

          galleryFigure.appendChild(galleryImage);
          modalGallery.appendChild(galleryFigure);
        });
      }

      function openBrandProjectModal(trigger) {
        activeProjectTrigger = trigger;
        setModalContent(trigger);
        document.body.classList.add('brand-modal-open');
        brandProjectModal.classList.add('is-open');
        brandProjectModal.setAttribute('aria-hidden', 'false');
        closeButton.focus({ preventScroll: true });

        if (modalVideo.src) {
          modalVideo.play().catch(() => {});
        }
      }

      function closeBrandProjectModal() {
        brandProjectModal.classList.remove('is-open');
        brandProjectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('brand-modal-open');
        modalVideo.pause();

        if (activeProjectTrigger) {
          activeProjectTrigger.focus({ preventScroll: true });
        }
      }

      brandProjectTriggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
          openBrandProjectModal(trigger);
        });

        trigger.addEventListener('keydown', (event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          openBrandProjectModal(trigger);
        });
      });

      closeButton.addEventListener('click', closeBrandProjectModal);

      brandProjectModal.addEventListener('click', (event) => {
        if (event.target === brandProjectModal || event.target === modalPanel) {
          closeBrandProjectModal();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !brandProjectModal.classList.contains('is-open')) return;
        closeBrandProjectModal();
      });
    }


    /* =========================
    PAGE SCROLL CONTROLS
    ========================= */

    const aboutScrollHint = document.querySelector('.about-scroll-hint');
    if (aboutScrollHint && window.scrollY <= 8) {
      aboutScrollHint.classList.add('is-visible');
    }

    function updateScrollControls() {
      if (aboutScrollHint && window.scrollY > 8) {
        aboutScrollHint.classList.remove('is-visible');
      }

    }

    window.addEventListener('scroll', updateScrollControls);
    window.addEventListener('resize', updateScrollControls, { passive: true });
    updateScrollControls();

    // About testimonials: keep native scrolling and advance one card per step.
    const reviews = document.querySelector('.about-reviews');
    if (reviews) {
      const stage = reviews.querySelector('.about-reviews__stage');
      const deck = reviews.querySelector('.about-reviews__deck');
      const cards = [...deck.children];
      let step = 0;
      let start;
      let current;

      function updateReviews() {
        if (!step) return;
        const distance = start - reviews.getBoundingClientRect().top;
        const next = Math.max(0, Math.min(cards.length - 1, Math.round(distance / step)));
        if (next === current) return;
        current = next;
        cards.forEach((card, index) => {
          // Keep two card edges visible behind the active testimonial.
          card.dataset.depth = Math.max(-1, Math.min(2, index - current));
        });
      }

      function measureReviews() {
        const height = window.innerHeight;
        const inset = 20;
        reviews.classList.toggle('is-stacked', !reducedMotionPreference.matches);
        if (reducedMotionPreference.matches || deck.offsetHeight + inset + 16 > height) {
          reviews.classList.remove('is-stacked');
          cards.forEach(card => delete card.dataset.depth);
          step = 0;
          current = undefined;
          return;
        }

        // On smaller screens let the heading and illustration scroll above the deck.
        const spare = height - stage.offsetHeight;
        let top = Math.max(inset, spare / 2);
        if (spare < inset + 16) {
          const layout = stage.querySelector('.about-reviews__layout');
          const pinnedHeight = layout.offsetHeight + inset + 16 <= height
            ? layout.offsetHeight
            : deck.offsetHeight;
          top = inset + pinnedHeight - stage.offsetHeight;
        }
        step = Math.round(height * 0.65);
        start = top - parseFloat(getComputedStyle(reviews).paddingTop) - reviews.clientTop;
        reviews.style.setProperty('--review-top', top + 'px');
        reviews.style.setProperty('--review-travel', step * (cards.length - 1) + 'px');
        updateReviews();
      }

      cards.forEach((card, index) => { card.style.zIndex = cards.length - index; });
      window.addEventListener('scroll', updateReviews, { passive: true });
      window.addEventListener('resize', measureReviews);
      reducedMotionPreference.addEventListener('change', measureReviews);
      measureReviews();
      document.fonts.ready.then(measureReviews);
    }

    /* =========================
    CASE STUDY ANCHOR RAIL
    ========================= */

    const caseAnchorLinks = [...document.querySelectorAll('.case-anchor-nav a[href^="#"]')];

    if (caseAnchorLinks.length) {
      const caseAnchorSections = caseAnchorLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

      function setActiveCaseAnchor(id) {
        caseAnchorLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }

      const caseAnchorObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCaseAnchor(entry.target.id);
          }
        });
      }, {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      });

      caseAnchorSections.forEach((section) => {
        caseAnchorObserver.observe(section);
      });

      if (caseAnchorSections[0]) {
        setActiveCaseAnchor(caseAnchorSections[0].id);
      }
    }

    /* =========================
    CASE STUDY MODALS
    ========================= */

    const modalOpenButtons = [...document.querySelectorAll('[data-modal-open]')];
    let activeModalTrigger = null;

    modalOpenButtons.forEach((button) => {
      const modal = document.getElementById(button.dataset.modalOpen);

      if (!modal || typeof modal.showModal !== 'function') {
        return;
      }

      button.addEventListener('click', () => {
        activeModalTrigger = button;
        modal.showModal();
        document.body.classList.add('modal-open');
      });
    });

    document.querySelectorAll('.ewa-modal').forEach((modal) => {
      const closeButtons = modal.querySelectorAll('[data-modal-close]');

      closeButtons.forEach((button) => {
        button.addEventListener('click', () => {
          modal.close();
        });
      });

      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          modal.close();
        }
      });

      modal.addEventListener('close', () => {
        document.body.classList.remove('modal-open');

        if (activeModalTrigger) {
          activeModalTrigger.focus();
          activeModalTrigger = null;
        }
      });
    });

    /* =========================
    MOBILE NAVIGATION
    ========================= */

    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const mobileNavQuery = window.matchMedia('(max-width: 768px)');

    function setNavOpen(isOpen) {
      if (!navToggle || !navLinks) {
        return;
      }

      document.body.classList.toggle('nav-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    }

    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        setNavOpen(!document.body.classList.contains('nav-open'));
      });

      navLinks.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
          setNavOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          setNavOpen(false);
        }
      });

      mobileNavQuery.addEventListener('change', (event) => {
        if (!event.matches) {
          setNavOpen(false);
        }
      });
    }

    /* =========================
    CONTACT DROPDOWN
    ========================= */

    const contactMenu = document.querySelector('[data-contact-menu]');

    if (contactMenu) {
      const contactToggle = contactMenu.querySelector('.nav-contact__toggle');
      const contactPanel = contactMenu.querySelector('.nav-contact__panel');
      function setContactMenuOpen(isOpen) {
        contactMenu.classList.toggle('is-open', isOpen);
        contactToggle.setAttribute('aria-expanded', String(isOpen));
        contactPanel.setAttribute('aria-hidden', String(!isOpen));
        contactPanel.inert = !isOpen;
      }

      contactToggle.addEventListener('click', () => {
        setContactMenuOpen(!contactMenu.classList.contains('is-open'));
      });

      if (navLinks) {
        navLinks.addEventListener('click', (event) => {
          if (event.target.closest('a')) {
            setContactMenuOpen(false);
          }
        });
      }

      if (navToggle) {
        navToggle.addEventListener('click', () => {
          if (!document.body.classList.contains('nav-open')) {
            setContactMenuOpen(false);
          }
        });
      }

      document.addEventListener('click', (event) => {
        if (!contactMenu.contains(event.target)) {
          setContactMenuOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && contactMenu.classList.contains('is-open')) {
          setContactMenuOpen(false);
          contactToggle.focus();
        }
      });
    }

    /* =========================
    NOTES TYPEWRITER
    ========================= */

    const typewriterLines = [...document.querySelectorAll('[data-typewriter-text]')];

    if (typewriterLines.length) {
      const title = typewriterLines[0].closest('.notes-hero__title');

      typewriterLines.forEach((line) => {
        line.textContent = '';
      });

      async function typeLine(line) {
        const text = line.dataset.typewriterText || '';

        for (let i = 0; i <= text.length; i += 1) {
          line.textContent = text.slice(0, i);
          await new Promise(resolve => setTimeout(resolve, 58));
        }
      }

      async function runNotesTypewriter() {
        for (const line of typewriterLines) {
          await typeLine(line);
          await new Promise(resolve => setTimeout(resolve, 180));
        }

        if (title) {
          title.classList.add('is-complete');
        }
      }

      setTimeout(runNotesTypewriter, 320);
    }

    /* =========================
    PAGE TRANSITIONS
    ========================= */

    document.body.classList.add('page-transition-enter');
    requestAnimationFrame(() => {
      document.body.classList.remove('page-transition-enter');
    });

    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-transition-exit');
      document.body.classList.remove('page-transition-enter');
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');

      if (!link) {
        return;
      }

      const url = new URL(link.href, window.location.href);
      const isSamePageHash =
        url.origin === window.location.origin &&
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash;

      const shouldSkipTransition =
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target ||
        link.hasAttribute('download') ||
        link.href.startsWith('mailto:') ||
        link.href.startsWith('tel:') ||
        url.origin !== window.location.origin ||
        isSamePageHash;

      if (shouldSkipTransition) {
        return;
      }

      event.preventDefault();
      document.body.classList.add('page-transition-exit');

      window.setTimeout(() => {
        window.location.href = url.href;
      }, 100);
    });

    /* =========================
    DRAGGABLE PAPER STACK
    ========================= */

    const draggablePapers = document.querySelectorAll('.about-hero__paper');
    let topPaperZ = 10;

    draggablePapers.forEach((paper) => {
      const dragState = {
        isDragging: false,
        startX: 0,
        startY: 0,
        currentX: 0,
        currentY: 0
      };

      paper.addEventListener('pointerdown', (event) => {
        dragState.isDragging = true;
        dragState.startX = event.clientX - dragState.currentX;
        dragState.startY = event.clientY - dragState.currentY;

        paper.classList.add('is-dragging');
        paper.style.zIndex = String(topPaperZ++);
        paper.setPointerCapture(event.pointerId);
      });

      paper.addEventListener('pointermove', (event) => {
        if (!dragState.isDragging) {
          return;
        }

        dragState.currentX = event.clientX - dragState.startX;
        dragState.currentY = event.clientY - dragState.startY;

        paper.style.setProperty('--drag-x', `${dragState.currentX}px`);
        paper.style.setProperty('--drag-y', `${dragState.currentY}px`);
      });

      function stopDragging(event) {
        if (!dragState.isDragging) {
          return;
        }

        dragState.isDragging = false;
        paper.classList.remove('is-dragging');

        if (paper.hasPointerCapture(event.pointerId)) {
          paper.releasePointerCapture(event.pointerId);
        }
      }

      paper.addEventListener('pointerup', stopDragging);
      paper.addEventListener('pointercancel', stopDragging);
    });

    /* =========================
    ABOUT HERO PARALLAX
    ========================= */

    const aboutHero = document.querySelector('.about-hero');
    const aboutPapers = [...document.querySelectorAll('.about-hero__paper')];

    if (aboutHero && aboutPapers.length) {
      const clampParallax = (n, min, max) => Math.max(min, Math.min(max, n));
      const layerStrengths = [
        { x: -8, y: -10, scroll: 0.14 },
        { x: 7, y: -8, scroll: 0.1 },
        { x: -5, y: 9, scroll: 0.07 },
        { x: 12, y: 12, scroll: 0.16 }
      ];
      let pointerX = 0;
      let pointerY = 0;
      let targetX = 0;
      let targetY = 0;

      aboutHero.addEventListener('mousemove', (event) => {
        const rect = aboutHero.getBoundingClientRect();
        targetX = clampParallax((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
        targetY = clampParallax((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
      });

      aboutHero.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
      });

      function updateAboutHeroParallax() {
        const rect = aboutHero.getBoundingClientRect();
        const scrollAmount = clampParallax(-rect.top, 0, rect.height);

        pointerX += (targetX - pointerX) * 0.08;
        pointerY += (targetY - pointerY) * 0.08;

        aboutPapers.forEach((paper, index) => {
          const strength = layerStrengths[index] || layerStrengths[layerStrengths.length - 1];
          const parallaxX = pointerX * strength.x;
          const parallaxY = pointerY * strength.y - scrollAmount * strength.scroll;

          paper.style.setProperty('--parallax-x', `${parallaxX}px`);
          paper.style.setProperty('--parallax-y', `${parallaxY}px`);
        });

        requestAnimationFrame(updateAboutHeroParallax);
      }

      updateAboutHeroParallax();
    }

    // Calculate the actual path length and set CSS variable
    const cOutline = document.querySelector('.c-outline, #c-outline');
    if (cOutline) {
      const pathLength = cOutline.getTotalLength();
      
      // Match the dash to the real path length so the outline draws cleanly.
      document.documentElement.style.setProperty('--path-length', pathLength);
      cOutline.style.setProperty('--path-length', pathLength);
      
      cOutline.style.strokeDasharray = pathLength;
      cOutline.style.strokeDashoffset = pathLength;
    }

    // subtle mouse parallax
    const hero = document.querySelector('.hero');
    const svg = document.querySelector('.c-wrapper svg');

    if (hero && svg) {
      hero.addEventListener('mousemove', (e) => {

        const x = (e.clientX / window.innerWidth - 0.5);
        const y = (e.clientY / window.innerHeight - 0.5);

        svg.style.transform =
          `translate(${x * 20}px, ${y * 20}px)`;
      });

      hero.addEventListener('mouseleave', () => {

        svg.style.transform = `translate(0px,0px)`;
      });
    }

    const textReveals = document.querySelectorAll('[data-text-reveal]');
    if (textReveals.length && 'IntersectionObserver' in window && !prefersReducedMotion.matches) {
      const textRevealObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-text-visible');
            textRevealObserver.unobserve(entry.target);
          }
        }
      }, { threshold: 0.15 });

      textReveals.forEach((paragraph) => {
        const accessibleText = document.createElement('span');
        accessibleText.className = 'text-reveal__accessible';
        accessibleText.textContent = paragraph.textContent;
        const visual = document.createElement('span');
        visual.setAttribute('aria-hidden', 'true');
        visual.append(...paragraph.childNodes);
        paragraph.append(accessibleText, visual);

        const walker = document.createTreeWalker(visual, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        const count = accessibleText.textContent.length;
        let index = 0;
        for (const node of nodes) {
          const fragment = document.createDocumentFragment();
          for (const word of node.textContent.split(/(\s+)/)) {
            if (/^\s*$/.test(word)) {
              fragment.append(word);
              continue;
            }
            const group = document.createElement('span');
            group.className = 'text-reveal__word';
            for (const character of word) {
              const letter = document.createElement('span');
              letter.className = 'text-reveal__letter';
              letter.style.setProperty('--reveal-delay', `${index++ * Math.min(22, 1200 / count)}ms`);
              letter.textContent = character;
              group.append(letter);
            }
            fragment.append(group);
          }
          node.replaceWith(fragment);
        }
        paragraph.classList.add('has-text-reveal');
        textRevealObserver.observe(paragraph);
      });
    }

    const ditherHeading = document.querySelector('[data-dither-reveal]');
    if (ditherHeading && !prefersReducedMotion.matches) {
      // Use one decoded sprite sheet so each repaint only moves the mask.
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (context) {
        const frameCount = 97;
        const frameHeight = Math.ceil(ditherHeading.clientHeight / 3);
        canvas.width = Math.ceil(ditherHeading.clientWidth / 3);
        canvas.height = frameHeight * frameCount;
        const pattern = [
          [0, 8, 2, 10],
          [12, 4, 14, 6],
          [3, 11, 1, 9],
          [15, 7, 13, 5]
        ];
        context.fillStyle = '#fff';
        for (let frame = 0; frame < frameCount; frame++) {
          for (let y = 0; y < frameHeight; y++) {
            for (let x = 0; x < canvas.width; x++) {
              const threshold = x / canvas.width * 0.35 + pattern[y % 4][x % 4] / 16 * 0.65;
              if (threshold < (frame + 1) / frameCount) {
                context.fillRect(x, y + frame * frameHeight, 1, 1);
              }
            }
          }
        }

        const image = new Image();
        image.src = canvas.toDataURL();
        const ready = image.decode();
        // Keep the finished heading visible if frame decoding is slow or unavailable.
        Promise.race([ready.then(() => true), new Promise(resolve => setTimeout(() => resolve(false), 250))])
          .then((loaded) => {
            if (!loaded || prefersReducedMotion.matches) return;
            let started;
            let previousFrame = -1;
            let finished = false;

            function finishReveal() {
              if (finished) return;
              finished = true;
              ditherHeading.style.maskImage = 'none';
              ditherHeading.style.webkitMaskImage = 'none';
              ditherHeading.style.removeProperty('mask-size');
              ditherHeading.style.removeProperty('-webkit-mask-size');
              ditherHeading.style.removeProperty('mask-position');
              ditherHeading.style.removeProperty('-webkit-mask-position');
              ditherHeading.classList.remove('is-revealing');
            }

            function revealFrame(time) {
              if (finished) return;
              started ??= time;
              const progress = Math.min((time - started) / 1600, 1);
              if (progress === 1 || prefersReducedMotion.matches) {
                finishReveal();
                return;
              }
              const frame = Math.min(frameCount - 1, Math.floor(progress * (frameCount - 1)));
              if (frame !== previousFrame) {
                const position = `0% ${frame / (frameCount - 1) * 100}%`;
                ditherHeading.style.maskPosition = position;
                ditherHeading.style.webkitMaskPosition = position;
                previousFrame = frame;
              }
              requestAnimationFrame(revealFrame);
            }

            ditherHeading.classList.add('is-revealing');
            const mask = `url("${image.src}")`;
            ditherHeading.style.maskImage = mask;
            ditherHeading.style.webkitMaskImage = mask;
            ditherHeading.style.maskSize = `100% ${frameCount * 100}%`;
            ditherHeading.style.webkitMaskSize = `100% ${frameCount * 100}%`;
            ditherHeading.style.maskPosition = '0% 0%';
            ditherHeading.style.webkitMaskPosition = '0% 0%';
            requestAnimationFrame(revealFrame);
            setTimeout(finishReveal, 1800);
          }).catch(() => {});
      }
    }

    /* =========================
    SCROLL ANIMATIONS
    ========================= */

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with fade-in-up class
    document.querySelectorAll('.fade-in-up').forEach(el => {
      observer.observe(el);
    });

    /* =========================
    PARALLAX SKILLS STORY
    ========================= */

    const skillsStory = document.getElementById('skills-story');

    if (skillsStory) {
      const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
      const lerp = (a, b, t) => a + (b - a) * t;

      const skillsOrb = document.getElementById('skillsOrbSystem');
      const skillsChapter = document.getElementById('skillsChapter');
      const skillsChapterTitle = document.getElementById('skillsChapterTitle');
      const skillsChapterText = document.getElementById('skillsChapterText');
      const skillsFinal = document.getElementById('skillsFinal');
      const skillsWave = document.getElementById('skillsWave');
      const skillsEnvironment = document.getElementById('skillsEnvironment');
      const skillsIntroCopy = document.getElementById('skillsIntroCopy');
      const skillsScene = document.querySelector('.skills-scene');
      const skillsNodes = ['skillStrategy', 'skillService', 'skillEnterprise', 'skillCreative', 'skillSystems']
        .map(id => document.getElementById(id))
        .filter(Boolean);
      const skillsPaths = ['skillPath1', 'skillPath2', 'skillPath3', 'skillPath4', 'skillPath5']
        .map(id => document.getElementById(id))
        .filter(Boolean);
      const skillsLabels = [...document.querySelectorAll('.skills-label')];
      const skillsSteps = [1, 2, 3, 4, 5]
        .map(i => document.getElementById(`skillStep${i}`))
        .filter(Boolean);

      const skillsChapters = [
        {
          title: 'Design is never just UI.',
          text: 'Every interface is connected to a business decision, a user journey, a system constraint, and a story.'
        },
        {
          title: 'Strategy connects everything.',
          text: 'Research, data, growth, and customer context shape the decisions behind the experience.'
        },
        {
          title: 'Systems make ideas scalable.',
          text: 'Components, accessibility, and documentation turn one-off design work into repeatable product quality.'
        },
        {
          title: 'Story gives systems meaning.',
          text: 'Art direction brings clarity, emotion, and momentum to product experiences.'
        }
      ];

      function setSkillsActiveStep(index) {
        skillsSteps.forEach((step, i) => {
          step.classList.toggle('active', i === index);
        });
      }

      function revealSkillNode(node, amount) {
        node.style.setProperty('--nodeOpacity', amount);
        node.style.setProperty('--nodeScale', lerp(0.5, 1, amount));
      }

      function revealSkillPath(path, amount) {
        path.style.setProperty('--pathOpacity', amount * 0.85);
        path.style.setProperty('--dash', lerp(120, 0, amount));
      }

      function updateSkillsStory() {
        const rect = skillsStory.getBoundingClientRect();
        const scrollable = skillsStory.offsetHeight - window.innerHeight;
        const progress = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;

        if (skillsOrb) {
          skillsOrb.style.setProperty('--zoom', lerp(1.18, 0.82, progress));
          skillsOrb.style.setProperty('--tilt', `${lerp(0, 9, progress)}deg`);
        }

        if (skillsWave) {
          skillsWave.style.setProperty('--waveY', `${progress * 80}px`);
        }

        if (skillsEnvironment) {
          skillsEnvironment.style.setProperty('--gridMove', `${progress * -140}px`);
          skillsEnvironment.style.setProperty('--gridScale', lerp(1, 1.4, progress));
          skillsEnvironment.style.setProperty('--envOpacity', lerp(0.12, 0.42, progress));
        }

        const finalStepAmount = clamp((progress - 0.88) / 0.08, 0, 1);

        if (skillsScene) {
          skillsScene.style.setProperty('--sceneOpacity', lerp(1, 0.12, finalStepAmount));
        }

        if (skillsIntroCopy) {
          const introOpacity = clamp(1 - progress * 5.6, 0, 1);
          skillsIntroCopy.style.opacity = introOpacity;
          skillsIntroCopy.style.transform = `translateY(${progress * -40}px)`;
        }

        const revealAmounts = [
          clamp((progress - 0.05) / 0.12, 0, 1),
          clamp((progress - 0.18) / 0.12, 0, 1),
          clamp((progress - 0.30) / 0.12, 0, 1),
          clamp((progress - 0.45) / 0.12, 0, 1),
          clamp((progress - 0.58) / 0.12, 0, 1)
        ];

        skillsNodes.forEach((node, i) => revealSkillNode(node, revealAmounts[i] || 0));
        skillsPaths.forEach((path, i) => revealSkillPath(path, revealAmounts[i] || 0));

        const labelAmount = clamp((progress - 0.48) / 0.22, 0, 1);
        skillsLabels.forEach((label, i) => {
          const delay = (i % 4) * 0.08;
          label.style.setProperty('--skillOpacity', clamp(labelAmount - delay, 0, 1));
        });

        let chapterIndex = 0;
        if (progress > 0.38) chapterIndex = 1;
        if (progress > 0.58) chapterIndex = 2;
        if (progress > 0.72) chapterIndex = 3;
        const activeStepIndex = progress > 0.88 ? 4 : chapterIndex;

        if (skillsChapterTitle && skillsChapterText) {
          skillsChapterTitle.textContent = skillsChapters[chapterIndex].title;
          skillsChapterText.textContent = skillsChapters[chapterIndex].text;
        }

        if (skillsChapter) {
          const chapterFadeIn = clamp((progress - 0.2) / 0.08, 0, 1);
          const chapterFadeOut = clamp((0.86 - progress) / 0.06, 0, 1);
          const chapterOpacity = Math.min(chapterFadeIn, chapterFadeOut);
          skillsChapter.style.setProperty('--chapterOpacity', chapterOpacity);
          skillsChapter.style.setProperty('--chapterY', `${lerp(28, 0, chapterOpacity)}px`);
        }

        if (skillsFinal) {
          skillsFinal.style.setProperty('--finalOpacity', finalStepAmount);
          skillsFinal.style.setProperty('--finalY', `${lerp(50, 0, finalStepAmount)}px`);
        }

        setSkillsActiveStep(activeStepIndex);

        requestAnimationFrame(updateSkillsStory);
      }

      updateSkillsStory();

      skillsNodes.forEach((node, i) => {
        node.addEventListener('mouseenter', () => {
          skillsNodes.forEach(item => {
            item.style.filter = 'brightness(0.55)';
          });
          skillsPaths.forEach(path => {
            path.style.opacity = '0.1';
          });
          node.style.filter = 'brightness(1.22)';
          if (skillsPaths[i]) {
            skillsPaths[i].style.opacity = '1';
            skillsPaths[i].style.strokeWidth = '2.4';
          }
        });

        node.addEventListener('mouseleave', () => {
          skillsNodes.forEach(item => {
            item.style.filter = '';
          });
          skillsPaths.forEach(path => {
            path.style.opacity = '';
            path.style.strokeWidth = '';
          });
        });
      });
    }


// Tap a footer polaroid to reveal it on touch screens.
const polaroidLiftSound = new Audio('/audio/bencho-lift.wav');
polaroidLiftSound.preload = 'auto';

function playPolaroidLift() {
  polaroidLiftSound.currentTime = 0;
  polaroidLiftSound.play().catch(() => {});
}

document.querySelectorAll('.footer-polaroid').forEach((card) => {
  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') playPolaroidLift();
  });
  card.addEventListener('focus', () => {
    if (card.matches(':focus-visible')) playPolaroidLift();
  });
  card.addEventListener('click', () => {
    const expanded = card.getAttribute('aria-pressed') !== 'true';
    if (expanded && !window.matchMedia('(hover: hover)').matches) playPolaroidLift();
    document.querySelectorAll('.footer-polaroid').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === card && expanded));
    });
  });
});
