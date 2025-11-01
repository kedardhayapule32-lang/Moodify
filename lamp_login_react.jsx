import React, { useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import "./LampLogin.css";

export default function LampLogin() {
  useEffect(() => {
    gsap.registerPlugin(Draggable, MorphSVGPlugin);

    const AUDIO = {
      CLICK: new Audio("https://assets.codepen.io/605876/click.mp3"),
    };

    const ON = document.querySelector("#on");
    const OFF = document.querySelector("#off");
    const LOGIN_FORM = document.querySelector(".login-form");

    const PROXY = document.createElement("div");
    const CORDS = gsap.utils.toArray(".cords path");
    const CORD_DURATION = 0.1;
    const HIT = document.querySelector(".lamp__hit");
    const DUMMY_CORD = document.querySelector(".cord--dummy");
    const ENDX = DUMMY_CORD.getAttribute("x2");
    const ENDY = DUMMY_CORD.getAttribute("y2");

    const RESET = () => {
      gsap.set(PROXY, { x: ENDX, y: ENDY });
    };

    RESET();

    const STATE = { ON: false };

    gsap.set([".cords", HIT], { x: -10 });
    gsap.set(".lamp__eye", { rotate: 180, transformOrigin: "50% 50%", yPercent: 50 });

    const CORD_TL = gsap.timeline({
      paused: true,
      onStart: () => {
        STATE.ON = !STATE.ON;
        gsap.set(document.documentElement, { "--on": STATE.ON ? 1 : 0 });
        const hue = gsap.utils.random(0, 359);
        gsap.set(document.documentElement, {
          "--shade-hue": hue,
          "--glow-color": `hsl(${hue}, 40%, 45%)`,
          "--glow-color-dark": `hsl(${hue}, 40%, 35%)`,
        });

        gsap.set(".lamp__eye", { rotate: STATE.ON ? 0 : 180 });
        gsap.set([DUMMY_CORD, HIT], { display: "none" });
        gsap.set(CORDS[0], { display: "block" });
        AUDIO.CLICK.play();

        if (STATE.ON) {
          ON.setAttribute("checked", true);
          OFF.removeAttribute("checked");
          LOGIN_FORM.classList.add("active");
        } else {
          ON.removeAttribute("checked");
          OFF.setAttribute("checked", true);
          LOGIN_FORM.classList.remove("active");
        }
      },
      onComplete: () => {
        gsap.set([DUMMY_CORD, HIT], { display: "block" });
        gsap.set(CORDS[0], { display: "none" });
        RESET();
      },
    });

    for (let i = 1; i < CORDS.length; i++) {
      CORD_TL.add(
        gsap.to(CORDS[0], {
          morphSVG: CORDS[i],
          duration: CORD_DURATION,
          repeat: 1,
          yoyo: true,
        })
      );
    }

    Draggable.create(PROXY, {
      trigger: HIT,
      type: "x,y",
      onPress(e) {
        this.startX = e.x;
        this.startY = e.y;
      },
      onDrag() {
        gsap.set(DUMMY_CORD, {
          attr: { x2: this.x, y2: Math.max(400, this.y) },
        });
      },
      onRelease(e) {
        const distX = Math.abs(e.x - this.startX);
        const distY = Math.abs(e.y - this.startY);
        const travelled = Math.sqrt(distX ** 2 + distY ** 2);
        gsap.to(DUMMY_CORD, {
          attr: { x2: ENDX, y2: ENDY },
          duration: CORD_DURATION,
          onComplete: () => {
            if (travelled > 50) {
              CORD_TL.restart();
            } else {
              RESET();
            }
          },
        });
      },
    });

    gsap.set(".lamp", { display: "block" });
  }, []);

  return (
    <div className="container">
      <form className="radio-controls">
        <input type="radio" id="on" name="status" value="on" />
        <label htmlFor="on">On</label>
        <input type="radio" id="off" name="status" value="off" />
        <label htmlFor="off">Off</label>
      </form>

      {/* Full SVG from original HTML */}
      <svg className="lamp" viewBox="0 0 333 484" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Paste your full SVG content here from index.html */}
      </svg>

      <div className="login-form">
        <h2>Welcome Back</h2>
        <form>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" placeholder="Enter your username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="login-btn">Login</button>
          <div className="form-footer">
            <a href="#" className="forgot-link">Forgot Password?</a>
          </div>
        </form>
      </div>
    </div>
  );
}