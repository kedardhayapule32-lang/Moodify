import React, { useState, useEffect } from 'react';
import './EmojiPopper.css';

const EmojiPopper = ({ emoji }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (emoji) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 1000); // Disappear after 1 second
      return () => clearTimeout(timer);
    }
  }, [emoji]);

  if (!visible) {
    return null;
  }

  return (
    <div className="emoji-popper">
      {emoji}
    </div>
  );
};

export default EmojiPopper;
