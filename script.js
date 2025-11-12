let tl = gsap.timeline()
tl.from(".hero-title p:nth-child(1)",{
    x: 200,
    delay: 0,
    duration: 0.3,
    opacity: 0
})
tl.from(".hero-title p:nth-child(2)",{
    x: 200,
    delay: 0.4,
    duration: 0.5,
    opacity: 0
})
tl.from(".hero-title p:nth-child(3)",{
    scale: 0,
    delay: 0.5,
    duration: 0.6,
    opacity: 0.3
})
tl.from(".nav",{
    y: -200,
    delay: 0,
    duration: 0.7,
    opacity: 0
})
tl.from(".hero-content",{
    y: 200,
    delay: 0,
    duration: 0.5,
    opacity: 0
})

let img1TL = gsap.timeline({ paused: true });
let img2TL = gsap.timeline({ paused: true });
let img3TL = gsap.timeline({ paused: true });
let img4TL = gsap.timeline({ paused: true });

img1TL.from(".analysis .img1",{
    y: 200,
    opacity: 0.5,
    duration: 1,
    delay: 0
})
img1TL.to(".analysis .img1",{
    transform: "rotate(-4deg) translateX(-150%) translateY(-150%)",
    duration: 1,
    delay: 0.5
})

img2TL.from(".analysis .img2",{
    y: 200,
    opacity: 0.5,
    duration: 1,
    delay: 0.1
})
img2TL.to(".analysis .img2",{
    transform: "rotate(8deg) translateX(-150%) translateY(80%)",
    duration: 1,
    delay: 0.6
})

img3TL.from(".analysis .img3",{
    y: 200,
    opacity: 0.5,
    duration: 1,
    delay: 0.15
})
img3TL.to(".analysis .img3",{
    transform: "rotate(-4deg) translateX(65%) translateY(-150%)",
    duration: 1,
    delay: 0.7
})

img4TL.from(".analysis .img4",{
    y: 200,
    opacity: 0.5,
    duration: 1,
    delay: 0.2
})
img4TL.to(".analysis .img4",{
    transform: "rotate(-8deg) translateX(50%) translateY(65%)",
    duration: 1,
    delay: 0.8
})

ScrollTrigger.create({
    trigger: ".analysis",
    start: "top 30%",
    onEnter: () => {
        img1TL.play();
        img2TL.play();
        img3TL.play();
        img4TL.play();
    },
    once: true
});



















