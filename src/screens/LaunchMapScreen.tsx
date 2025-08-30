import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../App";

type Launchpad = {
  id: string;
  name: string;
  locality: string;
  region: string;
  latitude: number;
  longitude: number;
};

type Props = {
  route: RouteProp<RootStackParamList, "LaunchMap">;
};

export default function LaunchMapScreen({ route }: Props) {
  const { launchpadId } = route.params;
  const [launchpad, setLaunchpad] = useState<Launchpad | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.spacexdata.com/v4/launchpads/${launchpadId}`)
      .then((res) => res.json())
      .then((data: Launchpad) => {
        setLaunchpad(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [launchpadId]);

  if (loading || !launchpad) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: launchpad.latitude,
        longitude: launchpad.longitude,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5,
      }}
    >
      <Marker
        coordinate={{
          latitude: launchpad.latitude,
          longitude: launchpad.longitude,
        }}
        title={launchpad.name}
        description={`${launchpad.locality}, ${launchpad.region}`}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
