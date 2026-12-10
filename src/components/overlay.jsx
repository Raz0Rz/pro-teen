import { createPortal } from 'react-dom';
import './Overlay.scss';

function Overlay({ onClick }) {
    return createPortal(
        <div className="back_active" onClick={onClick}></div>,
        document.body
    );
}

export default Overlay;