import React from 'react';
import InfoScreen from '../../components/InfoScreen';

export default function SettingsRoute() {
  return (
    <InfoScreen
      icon="settings-outline"
      title="Settings"
      body="App preferences will appear here."
    />
  );
}
