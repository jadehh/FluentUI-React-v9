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
  },
});

const Dashboard = () => {
  const styles = useStyles();
  
  return (
    <div className={styles.root}>
      <Text className={styles.title}>Dashboard</Text>
      <Text className={styles.subtitle}>
        Welcome to the Contoso HR Dashboard! Here you can view key metrics and insights.
      </Text>
      
      <div className={styles.card}>
        <Text style={{ fontSize: tokens.fontSizeBase400, fontWeight: tokens.fontWeightSemibold }}>
          Quick Stats
        </Text>
        <div style={{ marginTop: tokens.spacingVerticalM }}>
          <Text style={{ marginBottom: tokens.spacingVerticalS }}>Total Employees: 1,248</Text>
          <Text style={{ marginBottom: tokens.spacingVerticalS }}>Open Positions: 36</Text>
          <Text style={{ marginBottom: tokens.spacingVerticalS }}>Active Projects: 42</Text>
          <Text>Training Completions: 89%</Text>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
