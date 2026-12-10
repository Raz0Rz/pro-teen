import cross from '../assets/cross.svg'
import max from '../assets/max.svg'
import vk from '../assets/vk.svg'
import './window.css';
import Line from './line.jsx'

function Window({ 
  hrefvk,
  hrefmax = 'https://max.ru/u/f9LHodD0cOKPyTR7e2jQ_ijkdGjZB4rtXwKOPvfKmGf7VbI8Cx9CB8hpp0U',
  className = "",
  onClose
}) {
  const WindowClass = `Window_${className}`.trim();
  return (
    <div className={WindowClass}>
        <div className='info_window'>
          <button className='cross_window' target='button' onClick={onClose}>
              <img src={cross} alt="Выйти" />
            </button>
          <div className='top_window'>
              <a type='_blank' href={hrefmax}>
                <img src={max} alt="Макс" />
              </a>
          </div>
          <Line 
            className='green'
          />
          <div className='bot_window'>
              <a target='_blank' href={hrefvk}>
                <img src={vk} alt='Вконтакте' />
              </a>
          </div>
        </div>
    </div>
  );
}

export default Window;