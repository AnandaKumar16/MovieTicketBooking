import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { Linking } from "react-native";

const MovieDetailsScreen = ({ route }) => {
    const navigation = useNavigation();
    const { image, name } = route.params || {};
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* MOVIE BANNER */}
                <View style={styles.bannerContainer}>
                    <Image
                        source={image}
                        style={styles.banner}
                    />

                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backBtn}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.shareBtn}>
                        <Ionicons name="share-social-outline" size={22} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.playBtn}
                        onPress={() =>
                            Linking.openURL("https://www.youtube.com/watch?v=qfQ4-suh4Pk")
                        }
                    >
                        <Ionicons name="play-circle" size={60} color="#fff" />
                    </TouchableOpacity>
                </View>


                {/* TITLE */}
                <View style={styles.contentContainer}>

                    <Text style={styles.title}>
                        
                    </Text>


                    {/* GENRE TAGS */}
                    <View style={styles.genreRow}>
                        <View style={styles.genreTag}>
                            <Text style={styles.genreText}>ACTION</Text>
                        </View>

                        <View style={styles.genreTag}>
                            <Text style={styles.genreText}>DRAMA</Text>
                        </View>
                    </View>


                    {/* MOVIE INFO GRID */}
                    <View style={styles.infoGrid}>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Censor Rating</Text>
                            <Text style={styles.infoValue}>A</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Duration</Text>
                            <Text style={styles.infoValue}>3h 55m</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Release Date</Text>
                            <Text style={styles.infoValue}>Mar 19, 2026</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Available in</Text>
                            <Text style={styles.infoValue}>Hindi</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Audio Description</Text>
                            <Text style={styles.infoValue}>Yes</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>
                                Closed Captions(CC)/Open Captions(OC)
                            </Text>
                            <Text style={styles.infoValue}>Yes</Text>
                        </View>

                    </View>


                    {/* OFFERS SECTION */}
                    <Text style={styles.sectionTitle}>
                        Available Offers
                    </Text>

                    <View style={styles.offerCard}>
                        <Text style={styles.offerText}>
                            Buy 1 ticket get 1 free on movie tickets
                        </Text>

                        <Text style={styles.offerDate}>
                            Valid till Tue, Jun 30, 2026
                        </Text>
                    </View>


                    {/* PLOT SECTION */}
                    <Text style={styles.sectionTitle}>
                        Plot
                    </Text>

                    <Text style={styles.plotText}>
                        As rival gangs, corrupt officials and a ruthless Major Iqbal close
                        in, Hamza's mission for his country spirals into a bloody personal
                        war where the line between patriot and monster disappears in the
                        streets of Lyari.
                    </Text>


                    {/* BOOK NOW BUTTON */}
                    <TouchableOpacity onPress={() =>
                        navigation.navigate("BookNow")}
                         style = { styles.bookBtn } >
                            <Text style={styles.bookText}>
                                Book Now
                            </Text>
                    </TouchableOpacity>

            </View>

        </ScrollView>
        </SafeAreaView >
    );
};

export default MovieDetailsScreen;



/* STYLES */

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#fff",
    },

    bannerContainer: {
        height: 240,
    },

    banner: {
        height: "100%",
        width: "100%",
    },

    backBtn: {
        position: "absolute",
        top: 40,
        left: 15,
    },

    shareBtn: {
        position: "absolute",
        top: 40,
        right: 15,
    },

    playBtn: {
        position: "absolute",
        top: "40%",
        alignSelf: "center",
    },

    contentContainer: {
        padding: 16,
    },

    title: {
        fontSize: 22,
        fontWeight: "bold",
    },

    genreRow: {
        flexDirection: "row",
        marginTop: 10,
    },

    genreTag: {
        borderWidth: 1,
        borderColor: "#999",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        marginRight: 10,
    },

    genreText: {
        fontSize: 12,
    },

    infoGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 20,
    },

    infoItem: {
        width: "50%",
        marginBottom: 15,
    },

    infoLabel: {
        color: "gray",
        fontSize: 13,
    },

    infoValue: {
        fontWeight: "600",
        marginTop: 3,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 20,
    },

    offerCard: {
        backgroundColor: "#f3e2c7",
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
    },

    offerText: {
        fontWeight: "600",
    },

    offerDate: {
        marginTop: 5,
        color: "gray",
    },

    plotText: {
        marginTop: 10,
        lineHeight: 20,
        color: "#444",
    },

    bookBtn: {
        backgroundColor: "#ff4b11",
        padding: 16,
        borderRadius: 10,
        marginTop: 25,
        alignItems: "center",
    },

    bookText: {
        fontWeight: "bold",
        fontSize: 16,
    },

});