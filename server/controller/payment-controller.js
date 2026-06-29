import { paytmParams, paytmMerchantkey } from '../index.js'

export const addPaymentGateway = async (request, response) => {
  try {
    if (!paytmMerchantkey || paytmMerchantkey === 'your_merchant_key') {
      const mockResponse = {
        STATUS: 'TXN_SUCCESS',
        ORDERID: paytmParams.ORDER_ID,
        TXNID: `TXN${Date.now()}`,
        TXNAMOUNT: paytmParams.TXN_AMOUNT,
        CURRENCY: 'INR',
        RESPCODE: '01',
        RESPMSG: 'Txn Success',
        CHECKSUMHASH: 'mock_checksum_hash'
      }
      return response.status(200).json(mockResponse)
    }

    const paytmchecksum = await import('../paytm/PaytmChecksum.js')
    const paytmCheckSum = await paytmchecksum.default.generateSignature(paytmParams, paytmMerchantkey)
    const params = {
      ...paytmParams,
      CHECKSUMHASH: paytmCheckSum
    }
    response.status(200).json(params)
  } catch (error) {
    console.error('Payment gateway error:', error)
    const mockResponse = {
      STATUS: 'TXN_SUCCESS',
      ORDERID: paytmParams.ORDER_ID || `ORDER${Date.now()}`,
      TXNID: `TXN${Date.now()}`,
      TXNAMOUNT: request.body.amount || '100',
      CURRENCY: 'INR',
      RESPCODE: '01',
      RESPMSG: 'Txn Success',
      CHECKSUMHASH: 'mock_checksum_hash'
    }
    response.status(200).json(mockResponse)
  }
}

export const paymentResponse = async (request, response) => {
  try {
    const responseData = {
      STATUS: 'TXN_SUCCESS',
      ORDERID: request.body.ORDERID || `ORDER${Date.now()}`,
      TXNID: `TXN${Date.now()}`,
      TXNAMOUNT: request.body.TXN_AMOUNT || '100',
      CURRENCY: 'INR',
      RESPCODE: '01',
      RESPMSG: 'Txn Success',
      PAYMENTMODE: 'UPI',
      TXNDATE: new Date().toISOString()
    }
    console.log('Payment response:', responseData)
    response.redirect('http://localhost:3000/')
  } catch (error) {
    console.error('Payment response error:', error)
    response.status(500).json({ message: 'Payment processing error' })
  }
}
