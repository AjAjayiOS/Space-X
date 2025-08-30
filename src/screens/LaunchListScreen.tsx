import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
    ListRenderItem,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../App";

type Launch = {
    id: string;
    name: string;
    date_utc: string;
    success: boolean | null;
    details: string | null;
    links: {
        patch: {
            small: string | null;
        };
    };
};

type Props = {
    navigation: StackNavigationProp<RootStackParamList, "LaunchList">;
};

export default function LaunchListScreen({ navigation }: Props) {
    const [launches, setLaunches] = useState<Launch[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://api.spacexdata.com/v5/launches")
            .then((res) => res.json())
            .then((data: Launch[]) => {
                setLaunches(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const renderItem: ListRenderItem<Launch> = ({ item }) => {
        const missionName = item.name;
        const date = new Date(item.date_utc).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
        const image = item.links.patch.small ?? "";
        let status = "Upcoming";
        let statusColor = "#FFA500"; // orange
        if (item.success === true) {
            status = "Success";
            statusColor = "#4CAF50"; // green
        } else if (item.success === false) {
            status = "Failure";
            statusColor = "#F44336"; // red
        }

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() =>
                    navigation.navigate("LaunchDetails", { launchId: item.id })
                }
            >
                {image ? (
                    <Image source={{ uri: image }} style={styles.image} resizeMode="center" />
                ) : (
                    <View style={[styles.image, { backgroundColor: "#eee" }]} />
                )}
                <View style={styles.info}>
                    <Text style={styles.title}>{missionName}</Text>
                    <Text style={styles.date}>{date}</Text>
                    <View style={[styles.badge, { backgroundColor: `${statusColor}20` }]}>
                        <Text style={[styles.badgeText, { color: statusColor }]}>
                            {status}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };


    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="blue" />
            </View>
        );
    }

    return (
        <FlatList
            data={launches}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 10 }}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 12,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 12,
        marginRight: 12,
        backgroundColor: "#65c9f7",
    },
    info: {
        flex: 1,
        justifyContent: "center",
    },
    title: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 2,
    },
    date: {
        fontSize: 16,
        color: "gray",
        marginBottom: 6,
    },
    badge: {
        alignSelf: "flex-start",
        borderRadius: 8,
        paddingHorizontal: 18,
        paddingVertical: 6,
    },
    badgeText: {
        fontSize: 13,
        fontWeight: "500",
    },
    status: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: "600",
    },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
