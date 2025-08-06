import { FC } from 'react'
import Modal from '../Modal'
import './style.css'

interface InvoiceNoticeModalProps {
  isOpen: boolean
  onClose: () => void
}

const InvoiceNoticeModal: FC<InvoiceNoticeModalProps> = ({ isOpen, onClose }) => {
  const renderNoticeContent = () => {
    return (
      <div className="notice-content">
        <h3 style={{ margin: '6px 0px' }}>电子普通发票</h3>
        <p>
          1、根据现行税收政策，部分公司提供数电票，数电（普通发票）法律效力与现有电子普通发票相同。
          <a>发票详情须知&gt;</a>
          <br />
          2、电子普通发票和纸质普通发票具备同等法律效力，可支持报销入账，订单完成后24小时内开具，京东自营全面启用电子普通发票，非京东自营发票由第三方商家实际开具。
          <a>电子普通发票相关信息&gt;</a>
          <br />
          如商品由第三方卖家销售，发票类型及内容将由该卖家决定。<a>发票信息相关问题&gt;</a>
          <br />
          3、如您为企业采购，需要多单合并开具或批量提交发票可注册企业用户。<a>企业开票专属权益&gt;</a>
          <br />
          4、使用礼品卡支付部分的金额，不支持开发票
        </p>
        <h3 style={{ margin: '6px 0px' }}>专用发票</h3>
        <p>
          1、根据现行税收政策，部分公司提供数电票，数电（普通发票）法律效力与现有电子普通发票相同。
          <a>发票详情须知&gt;</a>
          <br />
          2、电子普通发票和纸质普通发票具备同等法律效力，可支持报销入账，订单完成后24小时内开具，京东自营全面启用电子普通发票，非京东自营发票由第三方商家实际开具。
          <a>电子普通发票相关信息&gt;</a>
          <br />
          如商品由第三方卖家销售，发票类型及内容将由该卖家决定。<a>发票信息相关问题&gt;</a>
          <br />
          3、如您为企业采购，需要多单合并开具或批量提交发票可注册企业用户。<a>企业开票专属权益&gt;</a>
          <br />
          4、使用礼品卡支付部分的金额，不支持开发票
        </p>
        <div className="notice-footer">
          <button className="notice-confirm-btn" onClick={onClose}>
            我知道了
          </button>
        </div>
      </div>
    )
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="开票须知" width={624} height={428}>
      {renderNoticeContent()}
    </Modal>
  )
}

export default InvoiceNoticeModal
