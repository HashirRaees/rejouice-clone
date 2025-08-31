// Locomotion code

function locoScroll() {
  gsap.registerPlugin(ScrollTrigger);

  // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
  });
  // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
  locoScroll.on("scroll", ScrollTrigger.update);

  // tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
  ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector(".main").style.transform
      ? "transform"
      : "fixed",
  });

  // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll.
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
  ScrollTrigger.refresh();
}
locoScroll();

// Custom cursor

function cursorEffect() {
  var main = document.querySelector(".main");
  var cursor = document.querySelector(".cursor");

  main.addEventListener("mousemove", function (event) {
    gsap.to(cursor, {
      y: event.y,
      x: event.x,
    });
    // cursor.style.left = event.x + "px"
    // cursor.style.top = event.y + "px"
  });

  main.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
    });
  });
  main.addEventListener("mouseleave", function () {
    gsap.to(cursor, {
      scale: 0,
      opacity: 0,
    });
  });
}
cursorEffect();

// Scrolling animation

function page2Animation() {
  gsap.from(".elem2 h1", {
    y: 70,
    opacity: 0,
    stagger: 0.7,
    duration: 4,
    scrollTrigger: {
      trigger: ".page2",
      scroller: ".main",
      start: "top 20%",
      end: "top 19%",
      // markers : true,
      scrub: 4,
    },
  });
}
page2Animation();

function MenuDrop() {
  var menu = document.querySelector("#menu");
  var close = document.querySelector("#close");
  var tl = gsap.timeline();

  tl.to(".full", {
    top: 0,
    duration: 0.8,
  });
  tl.from(".full h1", {
    y: 80,
    duration: 0.7,
    stagger: 0.28,
    opacity: 0,
  });
  tl.from(".full i", {
    opacity: 0,
  });
  tl.pause();

  menu.addEventListener("click", function () {
    tl.play();
  });
  close.addEventListener("click", function () {
    tl.reverse();
  });
}
MenuDrop()
