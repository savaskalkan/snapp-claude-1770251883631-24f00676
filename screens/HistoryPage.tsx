import React from 'react';
import PlaceholderPage from '../components/PlaceholderPage';

interface HistoryPageProps {
  navigation: any;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ navigation }) => {
  return (
    <PlaceholderPage
      pageTitle="Counter History"
      pageName="history"
      description="View previous counter values and timestamps"
      suggestedPrompt="Add history tracking to show counter changes over time"
    />
  );
};

export default HistoryPage;
