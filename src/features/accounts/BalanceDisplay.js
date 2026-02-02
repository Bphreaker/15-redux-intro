import { connect, useSelector } from "react-redux";

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

//mapStateToProps and connect are the old way of connectins components in Redux

function BalanceDisplay({ balance }) {
  //This is the easy way
  //const balance = useSelector((store) => store.account.balance);

  return <div className="balance">{formatCurrency(balance)}</div>;
}

function mapStateToProps(state) {
  return {
    balance: state.account.balance,
  };
}

export default connect(mapStateToProps)(BalanceDisplay);
