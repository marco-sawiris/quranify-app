import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import AppIcon from '../../components/AppIcon';
import { GlassView } from '../../components/GlassView';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarBackground: () =>
          Platform.OS === 'android' ? (
            <GlassView
              style={{
                flex: 1,
                borderRadius: 0,
                borderWidth: 0,
              }}
            />
          ) : undefined,
        tabBarStyle: {
          backgroundColor: Platform.select({
            android: 'rgba(10, 15, 29, 0.48)',
            default: '#0F172A',
          }),
          borderTopColor: 'rgba(160, 205, 255, 0.18)',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#10B981',
        tabBarInactiveTintColor: '#64748B',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color }) => (
            <AppIcon name="home-outline" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'البحث',
          tabBarIcon: ({ color }) => (
            <AppIcon name="search-outline" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="reciters"
        options={{
          title: 'القرّاء',
          tabBarIcon: ({ color }) => (
            <AppIcon name="people-outline" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="playlists"
        options={{
          title: 'القوائم',
          tabBarIcon: ({ color }) => (
            <AppIcon name="list-outline" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'الإحصاءات',
          tabBarIcon: ({ color }) => (
            <AppIcon name="stats-chart-outline" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'الإعدادات',
          tabBarIcon: ({ color }) => (
            <AppIcon name="settings-outline" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
