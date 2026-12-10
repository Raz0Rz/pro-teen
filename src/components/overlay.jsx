import { createPortal } from 'react-dom';
import './overlay.scss';

function Overlay({ onClick }) {
    return createPortal(
        <div className="back_active" onClick={onClick}></div>,
        document.body
    );
}

export default Overlay;