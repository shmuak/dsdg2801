import React from 'react';
import styles from './GeneratedForm.module.scss';
import { GeneratedFormProp } from '../../types';

export const GeneratedForm: React.FC<GeneratedFormProp> = ({ inputCount, textareaCount, checkboxCount }) => {
  return (
    <form className={styles.resultForm}>
    <h3 className={styles.resultTitle}>Generated Form</h3>    
      {[...Array(inputCount)].map((_, i) => (
        <input
          key={`input-${i}`}
          type="text"
          placeholder={`Input #${i + 1}`}
          className={styles.generatedInput}
        />
      ))}

      {[...Array(textareaCount)].map((_, i) => (
        <textarea
          key={`textarea-${i}`}
          placeholder={`Textarea #${i + 1}`}
          className={styles.generatedTextarea}
        />
      ))}

      {[...Array(checkboxCount)].map((_, i) => (
        <label key={`checkbox-${i}`} className={styles.checkboxWrapper}>
          <input type="checkbox" className={styles.generatedCheckbox} />
          Checkbox #{i + 1}
        </label>
      ))}
    </form>
  );
};
