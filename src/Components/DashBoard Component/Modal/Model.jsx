import React from "react";
import { Modal, Button } from "react-bootstrap";
import "./Model.css";
import { translations } from "../../../utilities/Translation";
import { useLanguage } from "../../../Context/LanguageProvider";

function Model({ show, handleClose, title, children, footerButtons }) {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";

  return (
    <Modal className={isRTL?"urdu-model":""} show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title className={isRTL ? "header" : ""}>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>{children}</Modal.Body>

      <Modal.Footer>
        {footerButtons ? (
          footerButtons
        ) : (
          <>
            <Button
              className={isRTL ? "urdu-button" : ""}
              variant="secondary"
              onClick={handleClose}
            >
              {translations[language].close}
            </Button>
            <Button
              className={isRTL ? "urdu-button" : ""}
              variant="primary"
              onClick={() => alert("Action Clicked!")}
            >
              {translations[language].save}
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
}

export default Model;
