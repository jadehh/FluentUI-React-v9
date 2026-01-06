import { Text, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    padding: tokens.spacingHorizontalL,
  },
  title: {
    fontSize: tokens.fontSizeHero800,
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: tokens.spacingVerticalL,
  },
  subtitle: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground3,
    marginBottom: tokens.spacingVerticalL,
  },
  card: {
    background: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
    boxShadow: tokens.shadow2,
    marginBottom: tokens.spacingVerticalL,
  },
  announcementTitle: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: tokens.spacingVerticalS,
  },
  announcementText: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground3,
    marginBottom: tokens.spacingVerticalM,
  },
  date: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground4,
  },
});

const Announcements = () => {
  const styles = useStyles();
  
  return (
    <div className={styles.root}>
      <Text className={styles.title}>Announcements</Text>
      <Text className={styles.subtitle}>
        Stay informed with the latest news and updates from the company.
      </Text>
      
      <div className={styles.card}>
        <Text className={styles.announcementTitle}>New HR Policy Update</Text>
        <Text className={styles.announcementText}>
          We are excited to announce a new flexible work policy that allows employees to choose their work hours between 8am and 6pm.
        </Text>
        <Text className={styles.date}>Posted on: January 6, 2024</Text>
      </div>
      
      <div className={styles.card}>
        <Text className={styles.announcementTitle}>Holiday Schedule 2024</Text>
        <Text className={styles.announcementText}>
          The official holiday schedule for 2024 has been released. Please check your email for the full list of holidays and observances.
        </Text>
        <Text className={styles.date}>Posted on: December 15, 2023</Text>
      </div>
    </div>
  );
};

export default Announcements;
