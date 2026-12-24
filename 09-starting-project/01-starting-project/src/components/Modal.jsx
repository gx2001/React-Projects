import { createPortal } from 'react-dom';
import { forwardRef, useImperativeHandle, useRef } from 'react';

const Modal = forwardRef(function Modal({ children, buttonCaption }, ref) {
  const dialog = useRef(); // ✅ Create ref

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal(); // ✅ Call dialog method
      }
    };
  });

  return createPortal(
    <dialog ref={dialog}> {/* ✅ Attach the ref here */}
      {children}
      <form method="dialog">
        <button>{buttonCaption}</button>
      </form>
    </dialog>,
    document.getElementById('modal-root') // ✅ Ensure this exists
  );
});

export default Modal;
