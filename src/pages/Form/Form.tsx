import React, { useState } from 'react';
import styles from './Form.module.scss';
import { GeneratedForm } from '../../components/GeneratedForm/GeneratedForm';
import { Button } from '../../components/Button/Button';
import { FormCounts } from '../../types';

export const Form = () => {
  const [counts, setCounts] = useState<FormCounts>({
    input: 0,
    textarea: 0,
    checkbox: 0,
  });

  const [built, setBuilt] = useState(false);

  const handleChange = (field: keyof FormCounts, value: string) => {
    const num = Math.max(0, Number(value.replace(/\D/g, '') || 0));
    setCounts((prev) => ({ ...prev, [field]: num }));
    setBuilt(false); 
  };

  const handleBuild = (e: React.FormEvent) => {
    e.preventDefault();
    setBuilt(true);
  };

  return (
    <div className={styles.container}>
      <form className={styles.configForm} onSubmit={handleBuild} noValidate>
        <h2 className={styles.title}>Configure Your Form</h2>

        {(['input', 'textarea', 'checkbox'] as (keyof FormCounts)[]).map((field) => (
          <label key={field} className={styles.row}>
            <span className={styles.labelText}>{field.charAt(0).toUpperCase() + field.slice(1)}</span>
            <input
              type="number"
              min={0}
              value={counts[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              className={styles.numberInput}
              aria-label={`Number of ${field}s`}
            />
          </label>
        ))}
        <Button  
            text='Build'
            className={styles.buildButton}
            disabled={counts.input + counts.textarea + counts.checkbox === 0}
        />
       
        </form>

        {built && (
            <div className={styles.resultFormWrapper}>
            <GeneratedForm
                inputCount={counts.input}
                textareaCount={counts.textarea}
                checkboxCount={counts.checkbox}
            />
            </div>
        )}
    </div>
  );
};
