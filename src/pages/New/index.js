import { Button, DatePicker, Input, NavBar } from 'antd-mobile'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/component/Icon'
import './index.scss'
import classNames from 'classnames'
import { useDispatch } from 'react-redux'
import dayjs from 'dayjs'
// import { createBill } from '@/store/slices/ka'
import { billListData } from '@/contents/billList'
// import { useDate } from '@/hooks/useDate'
import { addBillList } from '@/store/modules/billStore'

const KeepAccounts = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [money, setMoney] = useState('')
    const [billType, setBillType] = useState('pay')
    const [useFor, setUseFor] = useState('')

    // const { dateText, onShowDate, onHideDate } = useDate()
    const [dateVisible, setDateVisible] = useState(false)
    const moneyChange = (value) => {
        setMoney(value)
    }
    const saveBill = async () => {
        const data = {
            type: billType,
            money: billType === 'pay' ? 0 - money : +money,
            // date:
            //     dateText === '今天'
            //         ? dayjs()
            //         : dayjs(`${dateText} ${dayjs().format('HH:mm:ss')}`),
            date: new Date(),
            useFor: useFor,
        }
        // await dispatch(createBill(data))
        // navigate('/')
        dispatch(addBillList(data))
    }
    const [date,setDate]=useState()
    const dateConfirm = (value)=>{
        setDate(value)
        setDateVisible(false)
    }

    return (
        <div className="keepAccounts">
            <NavBar className="nav" onBack={() => navigate(-1)}>
                记一笔
            </NavBar>

            <div className="header">
                <div className="kaType">
                    <Button
                        shape="rounded"
                        className={classNames(billType === 'pay' ? 'selected' : '')}
                        onClick={() => setBillType('pay')}
                    >
                        支出
                    </Button>
                    <Button
                        className={classNames(billType === 'income' ? 'selected' : '')}
                        shape="rounded"
                        onClick={() => setBillType('income')}
                    >
                        收入
                    </Button>
                </div>

                <div className="kaFormWrapper">
                    <div className="kaForm">
                        <div className="date">
                        {/* <div className="date" onClick={onShowDate}> */}
                            <Icon type="calendar" className="icon" />
                            <span className="text" onClick={()=>setDateVisible(true)}>{dayjs(date).format('YYYY-MM-DD')}</span>
                            <DatePicker
                                className="kaDate"
                                title="记账日期"
                                visible={dateVisible}
                                // onClose={onHideDate}
                                max={new Date()}
                                onConfirm={dateConfirm}
                            />
                        </div>
                        <div className="kaInput">
                            <Input
                                className="input"
                                placeholder="0.00"
                                type="number"
                                value={money}
                                onChange={moneyChange}
                            />
                            <span className="iconYuan">¥</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="kaTypeList">
                {billListData[billType].map(item => {
                    return (
                        <div className="kaType" key={item.type}>
                            <div className="title">{item.name}</div>
                            <div className="list">
                                {item.list.map(item => {
                                    return (
                                        <div
                                            className={classNames(
                                                'item',
                                                useFor === item.type ? 'selected' : ''
                                            )}
                                            key={item.type}
                                            // onClick={() => setSelectedBillType(item.type)}
                                            onClick={() => setUseFor(item.type)}
                                        >
                                            <div className="icon">
                                                <Icon type={item.type} />
                                            </div>
                                            <div className="text">{item.name}</div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="btns">
                <Button className="btn save" onClick={() => saveBill()}>
                    保 存
                </Button>
            </div>
        </div>
    )
}

export default KeepAccounts
