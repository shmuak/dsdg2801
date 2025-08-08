import { useNavigate } from 'react-router-dom';

import { ButtonProps } from '../../types';

export const Button: React.FC<ButtonProps> = ({ text, className,disabled }) => {
        const navigate = useNavigate();
    return (
        <button 
        type='submit'
        className={className}
        onClick={() => {navigate("/form")}}
        disabled={disabled}
        >
        {text}
        </button>
    )
}   