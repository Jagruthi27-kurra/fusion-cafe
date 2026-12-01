import { useEffect } from "react";

import Icon from "../ui/Icon.jsx";

const HONK_EVENTS = ["click", "keydown", "touchstart"];
let honked = false; // once per page load, like the old site

/* The truck horn plays on the visitor's first interaction with the page
   (browsers block audio before that anyway), at most once per page load. */
function useTruckHonk() {
  useEffect(() => {
    if (honked) return undefined;

    function honk() {
      if (honked) return;
      honked = true;
      remove();
      const audio = new Audio("/multimedia/truck.wav");
      audio.volume = 0.5;
      audio.play().catch(() => {
        honked = false; // still blocked — try again on the next interaction
        add();
      });
    }
    function add() {
      HONK_EVENTS.forEach((evt) => document.addEventListener(evt, honk, { once: true }));
    }
    function remove() {
      HONK_EVENTS.forEach((evt) => document.removeEventListener(evt, honk));
    }

    add();
    return remove;
  }, []);
}

export default function PromoBar() {
  useTruckHonk();

  return (
    <div className="promo-bar">
      <Icon name="truck" className="promo-bar__truck" />
      <span>
        Now delivering via <strong>Swiggy</strong> &amp; <strong>Zomato</strong> — order your healthy meal today!
      </span>
    </div>
  );
}
