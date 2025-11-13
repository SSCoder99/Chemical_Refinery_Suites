/* eslint-disable eqeqeq */
/* eslint-disable @typescript-eslint/no-redeclare */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */

import React, { Component, useEffect, useState } from "react";
import "./export_chart_pdf.scss";
import exportIcon from "../../../assets/images/exportIcon.svg";
import exportModalIcon from "./../../../assets/images/exportModalIcon.svg";
import closeIcon from "../../../assets/images/closeIcon.svg";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  DatePicker,
  Select,
  Space,
  Button,
  Modal,
  Input,
  Checkbox,
} from "antd";
import type { DatePickerProps } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import moment from "moment";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs.extend(customParseFormat);

const dateFormat = "YYYY/MM/DD";

const customFormat: DatePickerProps["format"] = (value) =>
  `custom format: ${value.format(dateFormat)}`;

const fileType = [
  {
    value: "1",
    label: "PDF",
  },
];

const ExportChartPdf = (props: any) => {
  var [pdfCheck, setPdfCheck] = useState(false);
  var DateParams = {};
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromDate, getFromDate] = useState<string>("");
  const [toDate, getToDate] = useState<string>("");

  const [fromDates, setFromDates] = useState(
    dayjs(props.initialFromDate, dateFormat)
  );
  const [toDates, setToDates] = useState(
    dayjs(props.initialToDate, dateFormat)
  );

  // console.log("Props(From Date) --> ", props.initialFromDate,fromDates);
  // console.log("Props(To Date) --> ", props.initialToDate,toDates);
  useEffect(() => {
    // Update the states when the props change
    setFromDates(dayjs(props.initialFromDate, dateFormat));
    setToDates(dayjs(props.initialToDate, dateFormat));
  }, [props.initialFromDate, props.initialToDate]);

  const showExportModal = () => {
    setPdfCheck(false);
    setIsModalOpen(true);
  };
  const handleExportCancel = () => {
    setPdfCheck(false);
    setIsModalOpen(false);
  };

  const onChange = (e: CheckboxChangeEvent) => {
    // console.log(`pdf checked = ${e.target.checked}`);
    setPdfCheck(e.target.checked);
    // pdfCheck = e.target.checked;
    // console.log("PDF Checkbox Click", pdfCheck);
  };

  const onChangeFromDate: DatePickerProps["onChange"] = (
    date: any,
    dateString: any
  ) => {
    // console.log("From Date on Select >>>", dateString);
    getFromDate(dateString);
  };
  const onChangeToDate: DatePickerProps["onChange"] = (
    date: any,
    dateString: any
  ) => {
    // console.log("To Date on Select >>>", dateString);
    getToDate(dateString);
  };
  const downloadFile = (pdfCheck: boolean) => {
    if (pdfCheck == true) {
      // For Enabled Date :
      DateParams = {
        val1: `${fromDate + "T00:00:01.000Z"}`,
        val2: `${toDate + "T23:59:00.000Z"}`,
      };
    }
    if (pdfCheck == false) {
      // For Disabled Date :
      DateParams = {
        val1: `${props.initialFromDate}`,
        val2: `${props.initialToDate}`,
      };
    }
    setPdfCheck(false);
    handleExportCancel();
    props.onClickExportPdf(DateParams, pdfCheck);
    // console.log("Final Passing Date Params ::: ", DateParams);
  };

  return (
    <div className="exportModal">
      <img src={exportIcon} alt="list" style={{ marginBottom: "-5px" }} />
      &nbsp;
      <span onClick={showExportModal}>Export </span>
      {/* Modal Code Starts Here */}
      <Modal
        open={isModalOpen}
        footer={null}
        className="export-chart"
        closable={false}
      >
        <img
          src={closeIcon}
          onClick={handleExportCancel}
          alt="closeIcon"
          style={{ marginLeft: "95%" }}
        />
        <img
          src={exportModalIcon}
          alt="ExportModalIcon"
          style={{ marginLeft: "45%", marginTop: "-6%" }}
        />
        <p className="exportHeading">Export</p>
        <p className="exportDetail">
          Please Select the Date Range and the File Format{" "}
        </p>

        {!pdfCheck ? (
          <>
            <div
              style={{ display: "flex", marginLeft: "14%", paddingTop: "5%" }}
            >
              <Space>
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">From </span>
                  <DatePicker value={fromDates} disabled />
                </div>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">To </span>
                  <DatePicker value={toDates} disabled />
                </div>
              </Space>
            </div>

            <div className="pdfCheckBox">
              <Checkbox
                onChange={onChange}
                checked={pdfCheck}
                style={{ fontSize: "16px" }}
              >
                {" "}
                Select Checkbox for Date Change{" "}
              </Checkbox>
            </div>
          </>
        ) : (
          <>
            <div
              style={{ display: "flex", marginLeft: "14%", paddingTop: "5%" }}
            >
              <Space>
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">From </span>
                  <DatePicker
                    defaultValue={dayjs(`${props.initialFromDate}`, dateFormat)}
                    format={dateFormat}
                    disabled
                  />
                </div>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">To </span>
                  <DatePicker
                    defaultValue={dayjs(`${props.initialToDate}`, dateFormat)}
                    format={dateFormat}
                    disabled
                  />
                </div>
              </Space>
            </div>

            <div className="pdfCheckBox">
              <Checkbox
                onChange={onChange}
                checked={pdfCheck}
                style={{ fontSize: "16px" }}
              >
                {" "}
                Export for a Different Date Range{" "}
              </Checkbox>
            </div>

            <div
              style={{ display: "flex", marginLeft: "14%", paddingTop: "5%" }}
            >
              <Space>
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">From Date </span>
                  <DatePicker
                    placeholder="DD/MM/YY"
                    onChange={onChangeFromDate}
                  />
                </div>
                &nbsp;&nbsp;&nbsp;
                <div style={{ display: "grid" }}>
                  <span className="dateLabel">To Date</span>
                  <DatePicker
                    placeholder="DD/MM/YY"
                    onChange={onChangeToDate}
                  />
                </div>
              </Space>
            </div>
          </>
        )}

        <div style={{ marginLeft: "14%", paddingTop: "5%" }}>
          <p className="exportLabel">Export as</p>
          <Space>
            <Select
              options={fileType}
              defaultValue="PDF"
              style={{ width: 125 }}
              disabled
            />
          </Space>
        </div>
        <div className="btn-box">
          <Button
            className="access-apply"
            onClick={() => downloadFile(pdfCheck)}
          >
            {" "}
            Download{" "}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ExportChartPdf;
