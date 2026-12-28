import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const Transaction = () => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('DNP');

  const handleTransaction = () => {
    // 实现交易逻辑
    console.log(`Transferring ${amount} ${currency} to ${recipient}`);
  };

  return (
    <View>
      <Text>Recipient:</Text>
      <TextInput value={recipient} onChangeText={setRecipient} />
      <Text>Amount:</Text>
      <TextInput value={amount} onChangeText={setAmount} keyboardType='numeric' />
      <Text>Currency:</Text>
      <TextInput value={currency} onChangeText={setCurrency} />
      <Button title='Transfer' onPress={handleTransaction} />
    </View>
  );
};

export default Transaction;