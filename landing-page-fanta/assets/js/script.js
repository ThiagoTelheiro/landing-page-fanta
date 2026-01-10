var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    markers: true,
  },
});

tl.to("[data-fruit='fanta']", {
  top: "120%",
  left: "0%",
});

tl.to("[data-fruit='laranja']", {
  top: "160%",
  left: "23%",
});

tl.to("[data-fruit='laranja-cortada']", {
  width: "15%",
  top: "169%",
  right: "10%",
});

tl.to("[data-fruit='folha']", {
  top: "110%",
  left: "70%",
  rotate: "130deg",
});

tl.to("[data-fruit='folha-two']", {
  top: "110%",
  left: "0%",
  rotate: "530deg",
});
