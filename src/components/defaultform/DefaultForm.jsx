import React from 'react';
import './DefaultForm.css';
import { BsEmojiFrown } from "react-icons/bs";

const DefaultForm = () => {
  return (
    <div className="defaultform-container">
      <div className="defaultform-emoji"><BsEmojiFrown /></div>
      <div className="defaultform-message">
        Oops! Currently Under Development,<br />
        We'll notify you when we're ready to shine.
      </div>
    </div>
  );
};

export default DefaultForm;
