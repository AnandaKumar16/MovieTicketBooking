
import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Animated,
  TouchableWithoutFeedback,
  Dimensions,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');
const LEFT_SEATS   = [1, 2, 3];
const CENTER_SEATS = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
const RIGHT_SEATS  = [14, 15, 16];
const MAX_SEAT     = 16;
const MIN_SEAT     = 1;

const PREMIUM_ROWS = ['N', 'M', 'L', 'K'];
const ELITE_ROWS   = ['J', 'I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'A'];

const PRICE_MAP    = {};
PREMIUM_ROWS.forEach(r => { PRICE_MAP[r] = 110; });
ELITE_ROWS.forEach(r   => { PRICE_MAP[r] = 144; });

// Replace with real API data
const OCCUPIED_SEATS = ['N5', 'N6', 'J8', 'J9', 'H3', 'E10', 'E11'];

const GST_RATE = 0.18;
const CONV_FEE = 20; // per seat

const ORANGE = '#ff4b11';
function buildContiguousBlock(tappedId, count, occupied) {
  if (count === 1) return [tappedId];

  const row = tappedId.charAt(0);
  const num = parseInt(tappedId.slice(1), 10);
  const blocked = n => occupied.includes(`${row}${n}`);

  // Right sweep
  const rightNums = [];
  for (let r = num + 1; r <= MAX_SEAT && rightNums.length < count - 1; r++) {
    if (blocked(r)) { break; }
    rightNums.push(r);
  }

  // Left sweep — only for remaining needed seats
  const stillNeed = count - 1 - rightNums.length;
  const leftNums  = [];
  for (let l = num - 1; l >= MIN_SEAT && leftNums.length < stillNeed; l--) {
    if (blocked(l)) { break; }
    leftNums.unshift(l);
  }

  const all = [...leftNums, num, ...rightNums];
  return all.length === count ? all.map(n => `${row}${n}`) : null;
}

/* ══════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════ */
const SeatSelectionScreen = () => {
  const navigation = useNavigation();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatCount, setSeatCount]         = useState(null);
  const [sheetVisible, setSheetVisible]   = useState(false);
  const slideAnim = useRef(new Animated.Value(500)).current;

  // Show count picker on first load — same as BMS
  useEffect(() => {
    openSheet();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Pricing */
  const subtotal   = selectedSeats.reduce((s, id) => s + (PRICE_MAP[id[0]] || 0), 0);
  const convTotal  = selectedSeats.length * CONV_FEE;
  const gstAmount  = Math.round((subtotal + convTotal) * GST_RATE);
  const grandTotal = subtotal + convTotal + gstAmount;

  /* Bottom sheet animation */
  const openSheet = () => {
    setSheetVisible(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      friction: 8,
      tension: 55,
      useNativeDriver: true,
    }).start();
  };

  const closeSheet = () => {
    Animated.timing(slideAnim, {
      toValue: 500,
      duration: 260,
      useNativeDriver: true,
    }).start(() => setSheetVisible(false));
  };

  /* Seat press */
  const handleSeatPress = seatId => {
    if (OCCUPIED_SEATS.includes(seatId)) { return; }

    if (!seatCount) {
      openSheet();
      return;
    }

    // Deselect: tap any selected seat → clear all
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats([]);
      return;
    }

    const block = buildContiguousBlock(seatId, seatCount, OCCUPIED_SEATS);

    if (block) {
      setSelectedSeats(block);
    } else {
      Alert.alert(
        'Not enough seats',
        `Cannot find ${seatCount} adjacent free seats.\nTap a different seat or reduce the count.`,
        [{ text: 'OK' }],
      );
      setSelectedSeats([]);
    }
  };

  /* Count picker */
  const handleCountPick = n => {
    setSeatCount(n);
    setSelectedSeats([]);
    closeSheet();
  };

  /* ── Single seat tile ── */
  const renderSeat = (seatId, displayNum) => {
    const isSelected = selectedSeats.includes(seatId);
    const isOccupied = OCCUPIED_SEATS.includes(seatId);

    return (
      <TouchableOpacity
        key={seatId}
        disabled={isOccupied}
        activeOpacity={0.65}
        style={[
          styles.seat,
          isSelected && styles.seatSelected,
          isOccupied && styles.seatOccupied,
        ]}
        onPress={() => handleSeatPress(seatId)}
      >
        <Text
          style={[
            styles.seatNum,
            isSelected && styles.seatNumSelected,
            isOccupied && styles.seatNumOccupied,
          ]}
        >
          {displayNum}
        </Text>
      </TouchableOpacity>
    );
  };

  /* ── One section (PREMIUM / ELITE) ── */
  const renderSection = (rows, label, price) => (
    <View key={label} style={styles.section}>
      {/* Section heading with divider lines */}
      <View style={styles.sectionHeaderRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.sectionLabel}>{label}  ₹{price}</Text>
        <View style={styles.dividerLine} />
      </View>

      {rows.map(row => (
        <View key={row} style={styles.rowWrapper}>
          <Text style={styles.rowLbl}>{row}</Text>

          <View style={styles.rowSeats}>
            {/* Left block */}
            <View style={styles.seatBlock}>
              {LEFT_SEATS.map(n => renderSeat(`${row}${n}`, n))}
            </View>

            <View style={styles.aisle} />

            {/* Center block */}
            <View style={styles.seatBlock}>
              {CENTER_SEATS.map(n => renderSeat(`${row}${n}`, n))}
            </View>

            <View style={styles.aisle} />

            {/* Right block */}
            <View style={styles.seatBlock}>
              {RIGHT_SEATS.map(n => renderSeat(`${row}${n}`, n))}
            </View>
          </View>

          <Text style={styles.rowLbl}>{row}</Text>
        </View>
      ))}
    </View>
  );

  /* ══ RENDER ══ */
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Select Seats</Text>

        <TouchableOpacity style={styles.iconBtn} onPress={openSheet}>
          <MaterialIcons name="edit" size={20} color="#111" />
        </TouchableOpacity>
      </View>

      {/* Screen curve */}
      <View style={styles.screenWrap}>
        <View style={styles.screenCurve} />
        <Text style={styles.screenText}>SCREEN THIS WAY</Text>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {[
          { bg: '#fff',    border: '#bdbdbd', label: 'Available' },
          { bg: ORANGE,    border: ORANGE,    label: 'Selected'  },
          { bg: '#d9d9d9', border: '#d9d9d9', label: 'Sold Out'  },
        ].map(item => (
          <View key={item.label} style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: item.bg, borderColor: item.border }]} />
            <Text style={styles.legendText}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Seat map: outer = horizontal scroll, inner = vertical */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.outerScroll}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.innerContent}>
          {renderSection(PREMIUM_ROWS, 'PREMIUM', 110)}
          {renderSection(ELITE_ROWS,   'ELITE',   144)}
        </ScrollView>
      </ScrollView>

      {/* Summary bar */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryLeft}>
          <Text style={styles.summarySeats} numberOfLines={1}>
            {selectedSeats.length > 0
              ? `${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}  ·  ${selectedSeats.join(', ')}`
              : 'No seats selected'}
          </Text>
          {selectedSeats.length > 0 && (
            <Text style={styles.summaryBreakdown}>
              ₹{subtotal} + ₹{convTotal} conv. + ₹{gstAmount} GST
            </Text>
          )}
        </View>
        {selectedSeats.length > 0 && (
          <Text style={styles.summaryTotal}>₹{grandTotal}</Text>
        )}
      </View>

      {/* Proceed */}
      <TouchableOpacity
        disabled={selectedSeats.length === 0}
        activeOpacity={0.85}
        style={[
          styles.proceedBtn,
          selectedSeats.length > 0 && styles.proceedBtnActive,
        ]}
        onPress={() =>
          navigation.navigate('CheckoutScreen', {
            selectedSeats,
            subtotal,
            convTotal,
            gstAmount,
            grandTotal,
          })
        }
      >
        <Text style={styles.proceedText}>
          {selectedSeats.length === 0 ? 'Select Seats' : `Proceed  ₹${grandTotal}`}
        </Text>
      </TouchableOpacity>

      {/* Seat-count bottom sheet */}
      <Modal
        transparent
        visible={sheetVisible}
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeSheet}
      >
        {/* Tap backdrop to close */}
        <TouchableWithoutFeedback onPress={closeSheet}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.sheetHandle} />

          <Text style={styles.sheetTitle}>How many seats?</Text>
          <Text style={styles.sheetSub}>Adjacent seats will be auto-selected</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.countList}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => {
              const active = seatCount === n;
              return (
                <TouchableOpacity
                  key={n}
                  activeOpacity={0.7}
                  style={[styles.countCircle, active && styles.countCircleActive]}
                  onPress={() => handleCountPick(n)}
                >
                  <Text style={[styles.countNum, active && styles.countNumActive]}>{n}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>
      </Modal>
    </SafeAreaView>
  );
};

export default SeatSelectionScreen;

const SEAT_SIZE = 28;
const SEAT_MX   = 2;   // marginHorizontal per seat (gap = SEAT_MX * 2 = 4)
const AISLE_W   = 18;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },

  /* ── Screen curve ── */
  screenWrap: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 2,
  },
  screenCurve: {
    width: width * 0.7,
    height: 20,
    borderTopLeftRadius: 300,
    borderTopRightRadius: 300,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: '#c0c0c0',
    backgroundColor: '#f5f5f5',
  },
  screenText: {
    marginTop: 5,
    fontSize: 9,
    letterSpacing: 3,
    color: '#b0b0b0',
    fontWeight: '600',
  },

  /* ── Legend ── */
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 9,
    marginBottom: 40,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1.5,
    marginRight: 5,
  },
  legendText: {
    fontSize: 11,
    color: '#777',
  },

  /* ── Scrollable seat map ── */
  outerScroll: {
    flex: 1,
  },
  innerContent: {
    paddingHorizontal: 6,
    paddingBottom: 20,
    paddingTop: 2,
  },

  /* ── Section ── */
  section: {
    marginBottom: 18,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 6,
    paddingHorizontal: 8,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#ddd',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#666',
    letterSpacing: 1.2,
    marginHorizontal: 10,
  },

  /* ── Row ── */
  rowWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  rowLbl: {
    width: 20,
    fontSize: 11,
    fontWeight: '700',
    color: '#aaa',
    textAlign: 'center',
  },
  rowSeats: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatBlock: {
    flexDirection: 'row',
  },
  aisle: {
    width: AISLE_W,
  },

  /* ── Seat tile ── */
  seat: {
    width: SEAT_SIZE,
    height: SEAT_SIZE,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#bdbdbd',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: SEAT_MX,
  },
  seatSelected: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  seatOccupied: {
    backgroundColor: '#d9d9d9',
    borderColor: '#d9d9d9',
  },
  seatNum: {
    fontSize: 8,
    fontWeight: '700',
    color: '#555',
  },
  seatNumSelected: {
    color: '#fff',
  },
  seatNumOccupied: {
    color: '#bbb',
  },

  /* ── Summary bar ── */
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
  },
  summaryLeft: {
    flex: 1,
    marginRight: 10,
  },
  summarySeats: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111',
  },
  summaryBreakdown: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  summaryTotal: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  /* ── Proceed button ── */
  proceedBtn: {
    marginHorizontal: 14,
    marginTop: 6,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d0d0d0',
  },
  proceedBtnActive: {
    backgroundColor: ORANGE,
  },
  proceedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  /* ── Sheet backdrop ── */
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },

  /* ── Sheet panel ── */
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    elevation: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 14,
  },
  sheetTitle: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  sheetSub: {
    textAlign: 'center',
    fontSize: 12,
    color: '#aaa',
    marginBottom: 20,
    paddingHorizontal: 30,
  },
  countList: {
    paddingHorizontal: 16,
  },
  countCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  countCircleActive: {
    backgroundColor: ORANGE,
  },
  countNum: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  countNumActive: {
    color: '#fff',
  },
});