import { Button } from '../../components/Button/Button';
import styles from './Home.module.scss';

export const Home = () => {
  return (
    <div className={styles.wrapper}>
        <Button 
            text="FORM" 
            className={styles.button}
        />
    </div>
  );
};
