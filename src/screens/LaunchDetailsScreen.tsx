import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../App";
import { StackNavigationProp } from "@react-navigation/stack";

type Launch = {
    id: string;
    name: string;
    date_utc: string;
    success: boolean | null;
    details: string | null;
    launchpad: string;
    links: {
        patch: {
            small: string | null;
        };
    };
};

type Launchpad = {
    id: string;
    name: string;
    region: string;
    locality: string;
    details: string;
};

type LaunchDetailsScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    "LaunchDetails"
>;

type LaunchDetailsScreenRouteProp = RouteProp<
    RootStackParamList,
    "LaunchDetails"
>;

type Props = {
    route: LaunchDetailsScreenRouteProp;
    navigation: LaunchDetailsScreenNavigationProp;
};

export default function LaunchDetailsScreen({ route, navigation }: Props) {
    const { launchId } = route.params;
    const [launch, setLaunch] = useState<Launch | null>(null);
    const [launchpad, setLaunchpad] = useState<Launchpad | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(
                    `https://api.spacexdata.com/v5/launches/${launchId}`
                );
                const data: Launch = await res.json();
                setLaunch(data);

                if (data.launchpad) {
                    const res2 = await fetch(
                        `https://api.spacexdata.com/v4/launchpads/${data.launchpad}`
                    );
                    const padData: Launchpad = await res2.json();
                    setLaunchpad(padData);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [launchId]);

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="blue" />
            </View>
        );
    }

    if (!launch) {
        return (
            <View style={styles.loader}>
                <Text>Launch not found</Text>
            </View>
        );
    }

    const status =
        launch.success === true
            ? "Success"
            : launch.success === false
                ? "Failure"
                : "Upcoming";

    const statusColor =
        status === "Success" ? "#4CAF50" : status === "Failure" ? "#F44336" : "#FFA500";

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {/* Big image */}
            <Image
                source={{
                    uri:
                        launch.links.patch.small ??
                        "https://via.placeholder.com/300x200.png?text=No+Image",
                }}
                style={styles.image}
                resizeMode="contain"
            />

            {/* Mission Info */}
            <Text style={styles.title}>{launch.name}</Text>
            <Text style={styles.date}>
                {new Date(launch.date_utc).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                })}
            </Text>
            <View style={[styles.badge, { backgroundColor: `${statusColor}20` }]}>
                <Text style={[styles.badgeText, { color: statusColor }]}>{status}</Text>
            </View>

            {/* Launchpad Info */}
            {launchpad && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Launchpad Info</Text>
                    <Text style={styles.label}>Name</Text>
                    <Text style={styles.value}>{launchpad.name}</Text>
                    <Text style={styles.label}>Region</Text>
                    <Text style={styles.value}>
                        {launchpad.locality}, {launchpad.region}
                    </Text>
                    <Text style={styles.description}>{launchpad.details}</Text>

                    {/* Button */}
                    <View style={{ marginTop: 16 }}>
                        <TouchableOpacity
                            style={styles.mapButton}
                            onPress={() => navigation.navigate("LaunchMap", { launchpadId: launchpad.id })}
                        >
                            <Text style={styles.mapButtonText}>View Launchpad on Map</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#fff",
    },
    image: {
        width: "100%",
        height: 220,
        borderRadius: 16,
        marginBottom: 16,
        backgroundColor: "#65c9f7",
        padding: 10,
    },
    title: {
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 4,
    },
    date: {
        fontSize: 18,
        color: "gray",
        marginBottom: 8,
    },
    badge: {
        alignSelf: "flex-start",
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 6,
        marginBottom: 16,
    },
    badgeText: {
        fontSize: 14,
        fontWeight: "600",
    },
    section: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: "#eee",
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        marginTop: 6,
    },
    value: {
        fontSize: 15,
        marginBottom: 4,
    },
    description: {
        marginTop: 8,
        fontSize: 14,
        color: "gray",
        lineHeight: 20,
    },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    mapButton: {
        marginTop: 16,
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: "center",
    },
    mapButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
